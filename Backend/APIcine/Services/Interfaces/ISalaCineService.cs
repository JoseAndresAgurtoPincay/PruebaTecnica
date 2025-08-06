using APIcine.Model.Entities;

namespace APIcine.Services.Interfaces
{
    public interface ISalaCineService
    {
        Task<IEnumerable<sala_cine>> ObtenerSalasCinesAsync();
        Task<sala_cine?> ObtenerSalaPorIdAsync(int id);
        Task<bool> CrearSalaAsync(sala_cine sala);
        Task<bool> ActualizarSalaAsync(sala_cine sala);
        Task<bool> EliminarSalaAsync(int id);
        Task<string> ObtenerEstadoPorNombreSalaAsync(string nombre);
    }
}
