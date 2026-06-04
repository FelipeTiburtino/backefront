package com.lucas.trabalho;

import com.lucas.trabalho.model.Usuario;
import com.lucas.trabalho.repository.UsuarioRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/usuarios")
@CrossOrigin("*")
public class UsuariosController {

    private final UsuarioRepository usuarioRepository;

    public UsuariosController(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @PostMapping
    public Usuario salvar(@RequestBody Usuario usuario) {
        return usuarioRepository.save(usuario);
    }

    @GetMapping
    public List<Usuario> listar() {
        return usuarioRepository.findAll();
    }

    @PostMapping("/login")
    public Usuario login(@RequestBody Map<String, String> dados) {
        String email = dados.get("email");
        String senha = dados.get("senha");

        return usuarioRepository.findAll()
                .stream()
                .filter(usuario -> usuario.getEmail().equalsIgnoreCase(email))
                .filter(usuario -> usuario.getSenha().equals(senha))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Email ou senha inválidos"));
    }
}