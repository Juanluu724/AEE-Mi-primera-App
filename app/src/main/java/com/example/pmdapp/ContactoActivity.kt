package com.example.pmdapp

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import com.example.pmdapp.databinding.ActivityContactoBinding

class ContactoActivity : AppCompatActivity() {
    private lateinit var binding: ActivityContactoBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityContactoBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnEnviar.setOnClickListener {
            val data = Intent().apply {
                putExtra("name", binding.etNombre.text.toString())
                putExtra("email", binding.etEmail.text.toString())
                putExtra("message", binding.etMensaje.text.toString())
            }
            setResult(RESULT_OK, data)
            finish()
        }
    }
}
