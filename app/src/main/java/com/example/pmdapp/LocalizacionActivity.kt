package com.example.pmdapp

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import com.example.pmdapp.databinding.ActivityLocalizacionBinding

class LocalizacionActivity : AppCompatActivity() {
    private lateinit var binding: ActivityLocalizacionBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityLocalizacionBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.tvMapa.text = "Ubicación simulada: Plaza Mayor, Madrid"
    }
}
