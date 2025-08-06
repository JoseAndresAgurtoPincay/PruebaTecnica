using APIcine.Model.Entities;
using APIcine.Repository.Interfaces;
using APIcine.Services.Interfaces;

namespace APIcine.Services
{
    public class AsignacionService : IAsignacionService
    {
        private readonly IAsignacionRepository _repository;

        public AsignacionService(IAsignacionRepository repository)
        {
            _repository = repository;
        }

        public async Task<bool> AsignarAsync(pelicula_salacine asignacion)
        {
            return await _repository.AsignarPeliculaAsync(asignacion);
        }

        public async Task<IEnumerable<pelicula_salacine>> ObtenerTodasAsync()
        {
            return await _repository.ObtenerAsignacionesAsync();
        }
    }
}
