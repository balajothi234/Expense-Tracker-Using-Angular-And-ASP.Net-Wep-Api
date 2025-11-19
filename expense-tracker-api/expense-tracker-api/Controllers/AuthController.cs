using expense_tracker_api.Data;
using expense_tracker_api.Services;
using expense_tracker_api.Models;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Mvc;
using RouteAttribute = Microsoft.AspNetCore.Mvc.RouteAttribute;



namespace expense_tracker_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : Controller
    {
        private readonly AppDbContext _context;
        private readonly JwtService _jwt;
        public AuthController(AppDbContext context, JwtService jwt)
        {
            _context = context;
            _jwt = jwt;
        }
        [HttpPost("signup")]
        public IActionResult Signup(User user)
        {
            if (_context.users.Any(u => u.Email == user.Email))
                return BadRequest("user already existed");
            user.Password = BCrypt.Net.BCrypt.HashPassword(user.Password);

            _context.users.Add(user);
            _context.SaveChanges();
            return Ok(new { message = "Signup successful" });


        }
        [HttpPost("login")]
        public IActionResult Login(User user)
        {
            var existingUser = _context.users.FirstOrDefault(u => u.Email == user.Email);

            if (existingUser == null)
                return Unauthorized("Invalid email or password");

            // Verify bcrypt password
            bool isPasswordValid = BCrypt.Net.BCrypt.Verify(user.Password, existingUser.Password);

            if (!isPasswordValid)
                return Unauthorized("Invalid email or password");

            // Create JWT token AFTER verifying password
            var token = _jwt.GenerateToken(existingUser.Id.ToString(), existingUser.Email);

            return Ok(new
            {
                message = "Login successful",
                token = token,
                user = new
                {
                    existingUser.Id,
                    existingUser.Name,
                    existingUser.Email
                }
            });
        }
    }
    }
