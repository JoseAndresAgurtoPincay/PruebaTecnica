using APIcine.Model.Context;
using APIcine.Model.Entities;
using APIcine.Repository.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace APIcine.Repository
{
    public class SalaCineRepository : ISalaCineRepository
    {
        private readonly CinemaContext _context;

        public SalaCineRepository(CinemaContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<sala_cine>> ObtenerTodasLasSalasAsync()
        {
            return await _context.sala_cines
                .Where(s => s.estado)
                .ToListAsync();
        }

        public async Task<sala_cine?> ObtenerSalaPorIdAsync(int id)
        {
            return await _context.sala_cines
                .AsNoTracking()
                .FirstOrDefaultAsync(s => s.id_sala == id && s.estado);
        }

        public async Task<bool> AgregarSalaAsync(sala_cine sala)
        {
            await _context.sala_cines.AddAsync(sala);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> ActualizarSalaAsync(sala_cine sala)
        {
            _context.sala_cines.Update(sala);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> EliminarSalaAsync(int id)
        {
            var sala = await ObtenerSalaPorIdAsync(id);
            if (sala == null)
                return false;

            if (sala.estado)
            {
                sala.estado = false;
                _context.sala_cines.Update(sala);
                await _context.SaveChangesAsync();
            }

            return true;
        }


        public async Task<string> ObtenerEstadoSalaPorNombreAsync(string nombre)
        {
            var sala = await _context.sala_cines
                .FirstOrDefaultAsync(s => s.nombre == nombre);

            if (sala == null)
                return "Sala no encontrada";

            int cantidadPeliculas = await _context.pelicula_salacines
                .CountAsync(ps => ps.id_sala_cine == sala.id_sala);

            if (cantidadPeliculas < 3)
                return "Sala disponible";
            else if (cantidadPeliculas >= 3 && cantidadPeliculas <= 5)
                return $"Sala con {cantidadPeliculas} peliculas asignadas";
            else
                return "Sala no disponible";
        }
    }

}
