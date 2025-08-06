using APIcine.Model.Entities;

namespace APIcine.Services.Interfaces
{
    public interface IAsignacionService
    {
        Task<bool> AsignarAsync(pelicula_salacine asignacion);
        Task<IEnumerable<pelicula_salacine>> ObtenerTodasAsync();
    }
}
