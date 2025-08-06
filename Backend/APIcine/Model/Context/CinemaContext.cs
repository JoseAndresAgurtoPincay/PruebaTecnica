using System;
using System.Collections.Generic;
using APIcine.Model.Entities;
using Microsoft.EntityFrameworkCore;

namespace APIcine.Model.Context;

public partial class CinemaContext : DbContext
{
    public CinemaContext()
    {
    }

    public CinemaContext(DbContextOptions<CinemaContext> options)
        : base(options)
    {
    }

    public virtual DbSet<pelicula> peliculas { get; set; }

    public virtual DbSet<pelicula_salacine> pelicula_salacines { get; set; }

    public virtual DbSet<sala_cine> sala_cines { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Server=localhost\\SQLEXPRESS;Database=cineDB;Trusted_Connection=True;MultipleActiveResultSets=True;TrustServerCertificate=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<pelicula>(entity =>
        {
            entity.HasKey(e => e.id_pelicula).HasName("PK__pelicula__B5017F4D95ECEFDB");

            entity.ToTable("pelicula");

            entity.Property(e => e.nombre).HasMaxLength(150);
        });

        modelBuilder.Entity<pelicula_salacine>(entity =>
        {
            entity.HasKey(e => e.id_pelicula_sala).HasName("PK__pelicula__39BC477F4E65A7A3");

            entity.ToTable("pelicula_salacine");

            entity.HasOne(d => d.id_peliculaNavigation).WithMany(p => p.pelicula_salacines)
                .HasForeignKey(d => d.id_pelicula)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__pelicula___id_pe__4E88ABD4");

            entity.HasOne(d => d.id_sala_cineNavigation).WithMany(p => p.pelicula_salacines)
                .HasForeignKey(d => d.id_sala_cine)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__pelicula___id_sa__4D94879B");
        });

        modelBuilder.Entity<sala_cine>(entity =>
        {
            entity.HasKey(e => e.id_sala).HasName("PK__sala_cin__D18B015B0A87CA2C");

            entity.ToTable("sala_cine");

            entity.Property(e => e.nombre).HasMaxLength(100);
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
