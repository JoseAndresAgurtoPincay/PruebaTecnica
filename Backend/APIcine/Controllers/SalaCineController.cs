using APIcine.Model.Entities;
using APIcine.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace APIcine.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SalaCineController : ControllerBase
    {
        private readonly ISalaCineService _service;

        public SalaCineController(ISalaCineService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var salas = await _service.ObtenerSalasCinesAsync();
            return Ok(salas);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var sala = await _service.ObtenerSalaPorIdAsync(id);
            if (sala == null)
                return NotFound(new { message = "Sala no encontrada." });

            return Ok(sala);
        }

        [HttpGet("estado")]
        public async Task<IActionResult> ObtenerEstado([FromQuery] string nombre)
        {
            var estado = await _service.ObtenerEstadoPorNombreSalaAsync(nombre);
            return Ok(new { message = estado });
        }

        [HttpPost]
        public async Task<IActionResult> Crear([FromBody] sala_cine sala)
        {
            var resultado = await _service.CrearSalaAsync(sala);
            if (resultado)
                return Ok(new { message = "Sala creada correctamente." });
            else
                return BadRequest(new { error = "No se pudo crear la sala." });
        }

        [HttpPut]
        public async Task<IActionResult> Actualizar([FromBody] sala_cine sala)
        {
            var resultado = await _service.ActualizarSalaAsync(sala);
            if (resultado)
                return Ok(new { message = "Sala actualizada correctamente." });
            else
                return NotFound(new { message = "Sala no encontrada." });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> ActualizarSala(int id, [FromBody] sala_cine sala)
        {
            if (id != sala.id_sala)
                return BadRequest(new { message = "El id no coincide con el id del objeto sala." });

            var existente = await _service.ObtenerSalaPorIdAsync(id);
            if (existente == null)
                return NotFound(new { message = "Sala no encontrada." });

            var actualizado = await _service.ActualizarSalaAsync(sala);
            if (actualizado)
                return Ok(new { message = "Sala actualizada correctamente." });
            else
                return BadRequest(new { error = "Error al actualizar la sala." });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Eliminar(int id)
        {
            var resultado = await _service.EliminarSalaAsync(id);
            if (resultado)
                return Ok(new { message = "Eliminación lógica realizada." });
            else
                return NotFound(new { message = "Sala no encontrada." });
        }
    }
}
