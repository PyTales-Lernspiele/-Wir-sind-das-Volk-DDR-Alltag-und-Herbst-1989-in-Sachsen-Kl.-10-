"""Browserregression für die acht Standortfolgen.

Im Projektordner: python -m pip install playwright
Chromium installieren (Systempaket oder python -m playwright install chromium).
Start: python tests/test_spiel.py
Optional setzt CHROMIUM_PATH den Pfad zu einer vorhandenen Chromium-Installation.
"""

import os
import shutil
import threading
import unittest
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from itertools import product
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def tab_to(page, target):
    """Prüft die echte Tab-Reihenfolge, auch nach Dialogen und Szenenwechseln."""
    limit = page.locator("a, button, input, select, textarea, summary, audio").count() * 2 + 5
    for _ in range(limit):
        if target.evaluate("element => element === document.activeElement"):
            return
        page.keyboard.press("Tab")
    raise AssertionError(f"Über Tab nicht erreichbar: {target}")


class Controls:
    def __init__(self, page, mode):
        self.page = page
        self.mode = mode

    def press(self, target):
        if self.mode == "keyboard":
            tab_to(self.page, target)
            key = "Space" if target.get_attribute("type") in ("checkbox", "radio") else "Enter"
            self.page.keyboard.press(key)
        elif self.mode == "touch":
            target.tap()
        else:
            target.click()

    def text(self, target, value):
        if self.mode == "keyboard":
            tab_to(self.page, target)
            self.page.keyboard.press("Control+a")
            self.page.keyboard.insert_text(value)
        else:
            if self.mode == "touch":
                target.tap()
            target.fill(value)


class SpielTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        project = Path(__file__).resolve().parents[1]
        handler = partial(StaticFiles, directory=str(project))
        server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        cls.addClassCleanup(server.server_close)
        cls.addClassCleanup(server.shutdown)
        cls.url = f"http://127.0.0.1:{server.server_port}/"
        playwright = sync_playwright().start()
        cls.addClassCleanup(playwright.stop)
        cls.browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM_PATH") or shutil.which("chromium")
        )
        cls.addClassCleanup(cls.browser.close)

    def test_standorte_und_bericht(self):
        for index, route in enumerate(product(("city", "home"), repeat=3)):
            mode = "keyboard" if index == 0 else "touch" if index == 7 else "mouse"
            with self.subTest(route=route, mode=mode):
                ctx = self.browser.new_context(
                    viewport={"width": 390 if mode == "touch" else 1280, "height": 840},
                    has_touch=mode == "touch", is_mobile=mode == "touch", reduced_motion="reduce",
                )
                try:
                    self.spiele(ctx.new_page(), route, index, mode)
                finally:
                    ctx.close()

    def spiele(self, page, route, index, mode):
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)
        page.goto(self.url)
        page.set_default_timeout(6000)
        controls = Controls(page, mode)
        press = controls.press
        button = lambda name: page.get_by_role("button", name=name)
        press(button("Spiel beginnen"))
        name_field = page.locator("#player-name")
        expect(name_field).to_have_value("Anja")
        controls.text(name_field, "Mika")
        press(button("An den Küchentisch"))
        press(page.locator(".action-group button").nth(index % 2))
        expect(page.locator(".scene-copy")).to_contain_text("halb voll" if index % 2 == 0 else "Hoftor")
        press(button("Deinen Abend wählen"))

        skipped = index in (2, 5)
        notes = []
        for day, stop in enumerate(route):
            pin = page.locator(f'[data-stop="{stop}"]')
            if mode == "keyboard":
                tab_to(page, page.locator('[data-stop="markt"]'))
                for _ in range(3):
                    page.keyboard.press("ArrowRight")
                    if pin.get_attribute("aria-pressed") == "true":
                        break
            else:
                press(pin)
            expect(pin).to_have_attribute("aria-pressed", "true")
            press(button("Diesen Abend hier verbringen"))
            if mode != "mouse":
                scene = page.locator(".scene-illustration img")
                scene.evaluate("img => img.decode()")
                self.assertTrue(scene.evaluate("""img =>
                    Math.abs(img.clientHeight - img.clientWidth * img.naturalHeight / img.naturalWidth) < 1
                """))
                press(button("Vergrößern"))
                enlarged = page.locator(".full-illustration")
                enlarged.evaluate("img => img.decode()")
                self.assertEqual(enlarged.get_attribute("src"), scene.get_attribute("src"))
                self.assertGreater(enlarged.bounding_box()["width"], scene.bounding_box()["width"])
                expect(page.locator(".picture-scroll")).to_be_focused()
                if mode == "touch":
                    self.assertTrue(page.locator(".picture-scroll").evaluate(
                        "e => e.scrollLeft > 0 && e.scrollWidth > e.clientWidth"
                    ))
                    press(page.locator("#dismiss"))
                else:
                    page.keyboard.press("Escape")
                    expect(button("Vergrößern")).to_be_focused()
                expect(page.locator("#panel")).not_to_be_visible()
            point = 1 if day == 2 and skipped else 0
            selector = ".look-point" if mode == "touch" or day == 1 else ".action-group button"
            press(page.locator(selector).nth(point))
            expect(page.locator(".observation")).to_be_visible()
            if day == 0:
                press(page.locator(".margin-editor summary"))
                controls.text(page.locator(".margin-editor textarea"), "Am Sonntag habe ich nachgefragt.")
                page.reload()
                press(page.locator("#journal"))
                expect(page.locator(".journal-list")).to_contain_text("Am Sonntag habe ich nachgefragt.")
                press(page.locator("#dismiss"))
            press(button("Zum letzten Gespräch"))
            option = page.locator(".parting button").nth((day + index) % 2)
            notes.append(option.inner_text())
            press(option)
            expect(page.locator(".conversation-reply h2")).to_have_text(notes[-1])
            expect(page.locator(".parting")).to_have_count(0)
            if day < 2:
                press(button("Zu den Nachrichten"))
                expect(page.locator(".letter-text")).to_contain_text("Mika")
                press(button("Nächste Nachricht öffnen"))
                press(page.locator(".letter-sheet .choice-row").nth(index % 2))
            else:
                press(button("Den Abend abschließen"))

        press(page.locator("#lesung-versprechen summary"))
        expect(page.locator("#lesung-versprechen blockquote")).to_have_text(
            "„Deshalb versprechen die Genannten heute allen Bürgern, ihre ganze Kraft und Autorität dafür "
            "einzusetzen, dass dieser Dialog nicht nur im Bezirk Leipzig, sondern auch mit unserer Regierung "
            "geführt wird.“"
        )
        press(page.locator("#lesung-bitte summary"))
        expect(page.locator("#lesung-bitte blockquote")).to_have_text(
            "„Wir bitten Sie dringend um Besonnenheit, damit der friedliche Dialog möglich wird.“"
        )
        expect(page.locator("audio")).to_have_count(2)
        page.wait_for_function("[...document.querySelectorAll('audio')].every(a => a.duration > 0)")
        press(page.locator("#hear-address-0"))
        press(page.locator("#hear-promise-0"))
        press(button("Zurück an Lottes Küchentisch"))
        expect(page.locator(".report-personal")).to_contain_text("Am Sonntag habe ich nachgefragt.")
        if mode == "touch":
            press(page.locator("#claim-0"))
            press(button("Randnotiz übernehmen"))
            expect(page.locator("#wording-0")).to_have_value("Am Sonntag habe ich nachgefragt.")
            press(page.locator("#claim-0"))

        note = "missing-2" if skipped else "okt-zug" if route[2] == "city" else "okt-ankunft"
        pick = page.locator(f'.report-pick input[value="{note}"]')
        card = pick.locator("xpath=ancestor::div[contains(@class,'report-card')][1]")
        press(pick)
        kind = card.locator("select")
        if mode == "keyboard":
            tab_to(page, kind)
            page.keyboard.press("Home")
            page.keyboard.press("ArrowDown")
        else:
            kind.select_option("seen")
        wording = "Am Karl-Marx-Platz zogen Menschen vorbei."
        controls.text(card.locator("textarea"), wording)
        press(button("An Lotte übergeben"))
        page.reload()
        expect(page.locator(".report-quote")).to_have_text(f"„{wording}“")
        question = "Wer hätte dafür" if skipped else "wo soll ich sagen" if route[2] == "city" else "Standest du dort"
        expect(page.locator("#report-workshop")).to_contain_text(question)

        amend = index % 2 == 0
        # Im Tastaturdurchgang ist „Nachtrag“ das erste Radio der Gruppe.
        press(page.locator('input[name="decision"][value="' + ("revise" if amend else "keep") + '"]'))
        if amend:
            controls.text(page.locator("#revision-text"), "Die Notiz bezieht sich auf diesen Platz.")
        controls.text(page.locator("#kitchen-answer"), "Ich kann dir sagen, woher der Satz kommt.")
        press(button("Lotte antworten"))
        expect(page.locator(".signature")).to_have_text("Für Lotte, von Mika")
        expect(page.locator("#report-workshop h2")).to_have_text(
            "Der Rand auf Lottes Blatt" if amend else "Ein Blatt für die Küchenschublade"
        )
        afterword = page.locator(".report-afterword")
        press(afterword.locator("summary"))
        expect(afterword).to_contain_text("70.000")
        expect(afterword).to_contain_text("23. Oktober 1989")
        expect(afterword.locator("p a")).to_have_count(4)
        expect(afterword.locator("figcaption")).to_contain_text("Zeitgenössisches Foto · Leipzig, 23. Oktober 1989")
        photo = afterword.locator(".archive-photo img")
        photo.scroll_into_view_if_needed()
        photo.evaluate("img => img.decode()")
        expect(afterword).to_contain_text("Gesine Oltmanns")
        for day, stop in enumerate(route):
            category = "selbst gesehen" if stop == "city" else "von jemandem erfahren"
            if day == 2 and skipped:
                category = "noch ungeklärt"
            expect(afterword.locator(".report-memory strong").nth(day)).to_have_text("Im Spiel · " + category)
        expect(afterword.locator(".report-memory em").last).to_have_text("Am Karl-Marx-Platz zogen Menschen über den Ring.")
        self.assertEqual(errors, [])


if __name__ == "__main__":
    unittest.main()
