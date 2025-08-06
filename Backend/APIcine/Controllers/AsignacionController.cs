using APIcine.Model.DTOs;
using APIcine.Model.Entities;
using APIcine.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace APIcine.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AsignacionController : ControllerBase
    {
        private readonly IAsignacionService _service;

        public AsignacionController(IAsignacionService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var asignaciones = await _service.ObtenerTodasAsync();
            return Ok(asignaciones);
        }

        [HttpPost]
        public async Task<IActionResult> Asignar([FromBody] AsignacionCreateDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var asignacion = new pelicula_salacine
            {
                id_sala_cine = dto.IdSalaCine,
                id_pelicula = dto.IdPelicula,
                fecha_publicacion = dto.FechaPublicacion,
                fecha_fin = dto.FechaFin
            };

            var resultado = await _service.AsignarAsync(asignacion);
            return resultado
                ? Ok(new { mensaje = "Película asignada a la sala exitosamente", exito = true })
                : BadRequest(new { mensaje = "Error al asignar película a sala", exito = false });
        }

    }
}
