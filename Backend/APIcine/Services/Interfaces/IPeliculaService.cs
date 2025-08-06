using APIcine.Model.Entities;

namespace APIcine.Services.Interfaces
{
    public interface IPeliculaService
    {
        Task<IEnumerable<pelicula>> ObtenerTodasAsync();
        Task<pelicula?> ObtenerPeliculaPorIdAsync(int id);
        Task<IEnumerable<pelicula>> BuscarPeliculaPorNombreAsync(string nombre);
        Task<IEnumerable<pelicula>> BuscarPeliculaPorFechaPublicacionAsync(DateTime fecha);
        Task<bool> CrearPeliculaAsync(pelicula pelicula);
        Task<bool> ActualizarPeliculaAsync(pelicula pelicula);
        Task<bool> EliminarPeliculaAsync(int id);
    }
}
