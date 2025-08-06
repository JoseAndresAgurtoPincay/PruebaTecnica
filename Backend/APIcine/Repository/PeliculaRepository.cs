using APIcine.Model.Context;
using APIcine.Model.Entities;
using APIcine.Repository.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace APIcine.Repository
{
    public class PeliculaRepository : IPeliculaRepository
    {
        private readonly CinemaContext _context;

        public PeliculaRepository(CinemaContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<pelicula>> ObtenerTodasLasPeliculasAsync()
        {
            return await _context.peliculas
                .Where(p => !p.estaEliminada)
                .ToListAsync();
        }

        public async Task<pelicula?> ObtenerPeliculaPorIdAsync(int id)
        {
            return await _context.peliculas
                .AsNoTracking() 
                .FirstOrDefaultAsync(p => p.id_pelicula == id);
        }

        public async Task<IEnumerable<pelicula>> ObtenerPeliculasPorNombreAsync(string nombre)
        {
            return await _context.peliculas
                .Where(p => p.nombre.Contains(nombre) && !p.estaEliminada)
                .ToListAsync();
        }

        public async Task<IEnumerable<pelicula>> ObtenerPeliculasPorFechaDeEstrenoAsync(DateTime fecha)
        {
            return await _context.peliculas
                .FromSqlRaw("EXEC GetPeliculasPorFecha @fecha = {0}", fecha)
                .ToListAsync();
        }

        public async Task<bool> AgregarPeliculaAsync(pelicula pelicula)
        {
            await _context.peliculas.AddAsync(pelicula);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> ActualizarPeliculaAsync(pelicula pelicula)
        {
            _context.peliculas.Update(pelicula);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> EliminarLogicamentePeliculaAsync(int id)
        {
            var pelicula = await ObtenerPeliculaPorIdAsync(id);
            if (pelicula == null)
                return false;

            if (!pelicula.estaEliminada)
            {
                pelicula.estaEliminada = true;
                _context.peliculas.Update(pelicula);
                await _context.SaveChangesAsync();
            }
            return true;
        }

    }

}
