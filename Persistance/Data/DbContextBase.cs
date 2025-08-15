using Domain.Common;
using Domain.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using System.ComponentModel.DataAnnotations;

namespace Persistance.Data
{
    public class DbContextBase : DbContext
    {
        public Guid? Id => _id ?? (_id = Guid.NewGuid());
        private Guid? _id;

        public DbContextBase(DbContextOptions options)
            : base(options)
        {
            ChangeTracker.LazyLoadingEnabled = false;
        }

        public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        {
            OnValidate();
            OnBeforeSaveChanges();
            int result = await base.SaveChangesAsync(cancellationToken);
            OnAfterSaveChanges();
            return result;
        }

        protected virtual void OnBeforeSaveChanges() { }
        protected virtual void OnAfterSaveChanges() { }

        protected virtual void OnValidate()
        {
            var entities = from e in ChangeTracker.Entries()
                           where e.State == EntityState.Added || e.State == EntityState.Modified
                           select e.Entity;

            foreach (var entity in entities)
            {
                var validationContext = new ValidationContext(entity);
                Validator.ValidateObject(entity, validationContext, validateAllProperties: true);
            }
        }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            base.OnConfiguring(optionsBuilder);
            optionsBuilder.EnableSensitiveDataLogging(true);
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Convention globale : garder les noms EXACTS des entités et colonnes
            foreach (var entity in modelBuilder.Model.GetEntityTypes())
            {
                // Nom exact de la table (respect casse) dans schéma "public"
                entity.SetTableName(entity.GetTableName());
                entity.SetSchema("public");

                // Colonnes avec leur nom exact
                foreach (var property in entity.GetProperties())
                {
                    property.SetColumnName(property.Name);
                }
            }
        }

        protected virtual void UseAuditable()
        {
            foreach (var entry in ChangeTracker.Entries<IAuditable>())
            {
                if (entry.Entity is IAuditable entity)
                {
                    if (entry.State == EntityState.Added)
                        entity.CreatedDate = DateTime.Now;

                    if (entry.State == EntityState.Modified)
                        entity.ModifiedDate = DateTime.Now;
                }
            }
        }

        protected virtual void UseSoftDelete()
        {
            foreach (var entry in ChangeTracker.Entries<ISoftDelete>())
            {
                if (entry.Entity is ISoftDelete softDelete && entry.State == EntityState.Deleted)
                {
                    softDelete.IsDeleted = true;
                    softDelete.DeletedDate = DateTimeOffset.Now;
                    entry.State = EntityState.Modified;
                }
            }
        }
    }
}
