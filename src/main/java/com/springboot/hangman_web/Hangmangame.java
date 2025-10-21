package com.springboot.hangman_web;

import java.util.HashSet;
import java.util.Set;

public class Hangmangame {
    private String word;
    private Set<Character> guessedLetters;
    private int wrongGuesses;
    private int maxTries = 6;
    private String hint;

    public Hangmangame(String word, String hint) {
        this.word = word.toUpperCase();
        this.hint = hint;
        this.guessedLetters = new HashSet<>();
        this.wrongGuesses = 0;
    }

    public String getDisplayWord() {
        StringBuilder sb = new StringBuilder();
        for (char c : word.toCharArray()) {
            if (guessedLetters.contains(c)) sb.append(c).append(' ');
            else sb.append('_').append(' ');
        }
        return sb.toString().trim();
    }

    public boolean guess(char c) {
        c = Character.toUpperCase(c);
        if (guessedLetters.contains(c)) return true;

        guessedLetters.add(c);
        if (!word.contains(String.valueOf(c))) {
            wrongGuesses++;
            return false;
        }
        return true;
    }

    public boolean isGameOver() {
        return wrongGuesses >= maxTries || isWordGuessed();
    }

    public boolean isWordGuessed() {
        for (char c : word.toCharArray()) {
            if (!guessedLetters.contains(c)) return false;
        }
        return true;
    }

    public int getWrongGuesses() { return wrongGuesses; }
    public String getHint() { return hint; }
    public String getWord() { return word; }
}
