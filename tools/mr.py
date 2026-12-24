"""Marathi text helpers for the tools: words and their keys (the same rules as app/lang.js)."""
import re
import unicodedata

_L = '\u0900-\u0963\u0970-\u097F'
LETTERS = _L + '\\-'  # Devanagari letters and signs, and the hyphen (app/lang.js: notLetters)
WORD_RE = re.compile(f'[{_L}]+(?:-[{_L}]+)*')
UNIT_RE = re.compile('[^\\s—–]+')


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {m.end() for m in WORD_RE.finditer(text)}


def count_words(piece):
    """How many pronunciation-guide units a piece of text has (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if WORD_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    w = unicodedata.normalize('NFD', text[start:end])
    return re.sub(f'[^{LETTERS}]', '', w).strip('-')
