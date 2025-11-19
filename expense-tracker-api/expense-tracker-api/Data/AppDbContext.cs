using expense_tracker_api.Models;
using Microsoft.EntityFrameworkCore;

namespace expense_tracker_api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base( options) { } 
        public DbSet<User> users { get; set; }
        public DbSet<Expense> expenses { get; set; }
        
    }
}
