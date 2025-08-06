using APIcine.Model.Entities;
using APIcine.Repository.Interfaces;
using APIcine.Services.Interfaces;

namespace APIcine.Services
{
    public class SalaCineService : ISalaCineService
    {
        private readonly ISalaCineRepository _repository;

        public SalaCineService(ISalaCineRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<sala_cine>> ObtenerSalasCinesAsync()
        {
            return await _repository.ObtenerTodasLasSalasAsync();
        }

        public async Task<sala_cine?> ObtenerSalaPorIdAsync(int id)
        {
            return await _repository.ObtenerSalaPorIdAsync(id);
        }

        public async Task<bool> CrearSalaAsync(sala_cine sala)
        {
            return await _repository.AgregarSalaAsync(sala);
        }

        public async Task<bool> ActualizarSalaAsync(sala_cine sala)
        {
            return await _repository.ActualizarSalaAsync(sala);
        }

        public async Task<bool> EliminarSalaAsync(int id)
        {
            return await _repository.EliminarSalaAsync(id);
        }

        public async Task<string> ObtenerEstadoPorNombreSalaAsync(string nombre)
        {
            return await _repository.ObtenerEstadoSalaPorNombreAsync(nombre);
        }

    }
}
