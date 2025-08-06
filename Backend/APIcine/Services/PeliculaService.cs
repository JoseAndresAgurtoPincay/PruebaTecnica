using APIcine.Model.Entities;
using APIcine.Repository.Interfaces;
using APIcine.Services.Interfaces;

namespace APIcine.Services
{
    public class PeliculaService : IPeliculaService
    {
        private readonly IPeliculaRepository _repository;

        public PeliculaService(IPeliculaRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<pelicula>> ObtenerTodasAsync()
        {
            return await _repository.ObtenerTodasLasPeliculasAsync();
        }

        public async Task<pelicula?> ObtenerPeliculaPorIdAsync(int id)
        {
            return await _repository.ObtenerPeliculaPorIdAsync(id);
        }

        public async Task<IEnumerable<pelicula>> BuscarPeliculaPorNombreAsync(string nombre)
        {
            return await _repository.ObtenerPeliculasPorNombreAsync(nombre);
        }

        public async Task<IEnumerable<pelicula>> BuscarPeliculaPorFechaPublicacionAsync(DateTime fecha)
        {
            return await _repository.ObtenerPeliculasPorFechaDeEstrenoAsync(fecha);
        }

        public async Task<bool> CrearPeliculaAsync(pelicula pelicula)
        {
            return await _repository.AgregarPeliculaAsync(pelicula);
        }

        public async Task<bool> ActualizarPeliculaAsync(pelicula pelicula)
        {
            return await _repository.ActualizarPeliculaAsync(pelicula);
        }

        public async Task<bool> EliminarPeliculaAsync(int id)
        {
            return await _repository.EliminarLogicamentePeliculaAsync(id);
        }
    }
}
