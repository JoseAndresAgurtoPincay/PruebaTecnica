using APIcine.Model.Entities;
using APIcine.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace APIcine.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PeliculaController : ControllerBase
    {
        private readonly IPeliculaService _service;

        public PeliculaController(IPeliculaService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var peliculas = await _service.ObtenerTodasAsync();
            return Ok(peliculas);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetPeliculaById(int id)
        {
            var pelicula = await _service.ObtenerPeliculaPorIdAsync(id);
            if (pelicula == null) return NotFound();
            return Ok(pelicula);
        }

        [HttpGet("buscar")]
        public async Task<IActionResult> BuscarPeliculaPorNombre([FromQuery] string nombre)
        {
            var resultado = await _service.BuscarPeliculaPorNombreAsync(nombre);
            return Ok(resultado);
        }

        [HttpGet("fecha")]
        public async Task<IActionResult> BuscarPeliculaPorFecha([FromQuery] DateTime fecha)
        {
            if (fecha == default || fecha > DateTime.Today.AddYears(2))
                return BadRequest("La fecha no puede estar vacía o ser mayor a 2 años desde hoy.");

            var resultado = await _service.BuscarPeliculaPorFechaPublicacionAsync(fecha);
            return Ok(resultado);
        }

        [HttpPost]
        public async Task<IActionResult> CrearPelicula([FromBody] pelicula pelicula)
        {
            var creado = await _service.CrearPeliculaAsync(pelicula);

            return creado
                ? Ok(new { message = "Película creada" })
                : BadRequest(new { error = "No se pudo crear" });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> ActualizarPelicula(int id, [FromBody] pelicula pelicula)
        {
            if (id != pelicula.id_pelicula)
            {
                return BadRequest(new { message = "El id no coincide con el id del objeto pelicula." });
            }

            var existente = await _service.ObtenerPeliculaPorIdAsync(id);
            if (existente == null)
            {
                return NotFound(new { message = "Película no encontrada." });
            }

            var actualizado = await _service.ActualizarPeliculaAsync(pelicula);
            return actualizado
                ? Ok(new { message = "Película actualizada correctamente." })
                : BadRequest(new { message = "Error al actualizar la película." });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> EliminarPelicula(int id)
        {
            var eliminado = await _service.EliminarPeliculaAsync(id);
            if (eliminado)
            {
                return Ok(new { message = "Película eliminada correctamente" });
            }
            else
            {
                return NotFound(new { message = "Película no encontrada" });
            }
        }
    }
}
