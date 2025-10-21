package com.springboot.hangman_web;

import org.springframework.web.bind.annotation.*;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/hangman")
@CrossOrigin(origins = "*") // allow frontend requests
public class HangmanController {

    private ConcurrentHashMap<String, Hangmangame> games = new ConcurrentHashMap<>();

    @PostMapping("/start")
    public Object start(@RequestParam String word, @RequestParam String hint) {
        String id = UUID.randomUUID().toString();
        Hangmangame game = new Hangmangame(word, hint);
        games.put(id, game);
        return new Response(id, game.getDisplayWord(), game.getHint(), 0, false, false);
    }

    @PostMapping("/guess")
    public Object guess(@RequestParam String id, @RequestParam char letter) {
        Hangmangame game = games.get(id);
        if (game == null) return "Invalid game ID";

        game.guess(letter);
        boolean over = game.isGameOver();
        boolean win = game.isWordGuessed();

        return new Response(id, game.getDisplayWord(), game.getHint(), game.getWrongGuesses(), over, win);
    }

    static class Response {
        public String id, word, hint;
        public int wrongGuesses;
        public boolean gameOver, win;

        Response(String id, String word, String hint, int wrongGuesses, boolean gameOver, boolean win) {
            this.id = id; this.word = word; this.hint = hint;
            this.wrongGuesses = wrongGuesses; this.gameOver = gameOver; this.win = win;
        }
    }
}
