package com.example.pmdapp

import android.content.Intent
import android.os.Bundle
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import com.example.pmdapp.databinding.ActivityInicioBinding

class InicioActivity : AppCompatActivity() {
    private lateinit var binding: ActivityInicioBinding

    private val contactoLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        if (result.resultCode == RESULT_OK && result.data != null) {
            val n = result.data!!.getStringExtra("name").orEmpty()
            val e = result.data!!.getStringExtra("email").orEmpty()
            val m = result.data!!.getStringExtra("message").orEmpty()
            binding.tvContacto.text = "Contacto:\n$n\n$e\n$m"
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityInicioBinding.inflate(layoutInflater)
        setContentView(binding.root)

        val user = intent.getStringExtra("username") ?: "Invitado"
        binding.tvBienvenida.text = "Bienvenido, $user"

        binding.btnContacto.setOnClickListener {
            contactoLauncher.launch(Intent(this, ContactoActivity::class.java))
        }
        binding.btnSobreNos.setOnClickListener {
            startActivity(Intent(this, SobreNosotrosActivity::class.java))
        }
        binding.btnLocalizacion.setOnClickListener {
            startActivity(Intent(this, LocalizacionActivity::class.java))
        }
    }
}
