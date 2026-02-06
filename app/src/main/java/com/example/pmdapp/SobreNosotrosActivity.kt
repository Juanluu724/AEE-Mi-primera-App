package com.example.pmdapp

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import com.example.pmdapp.databinding.ActivitySobreNosotrosBinding

class SobreNosotrosActivity : AppCompatActivity() {
    private lateinit var binding: ActivitySobreNosotrosBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivitySobreNosotrosBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.tvInfo.text = """
            App demo PMD
            Profesor: Carlos Basulto Pardo
            Curso 2026
            Equipo: Estudiantes DAM/DAW
        """.trimIndent()
    }
}
