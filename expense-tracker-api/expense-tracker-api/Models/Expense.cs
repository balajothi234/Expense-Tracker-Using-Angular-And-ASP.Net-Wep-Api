namespace expense_tracker_api.Models
{
    public class Expense
    {
        public int Id { get; set; }
        public string ExpenseName { get; set; } = "";
        public decimal Amount { get; set; } 
        public DateTime Date { get; set; }
        public string Category { get; set; } = "";
        public string PaymentSource { get; set; } = "";
        public string Comment { get; set; } = "";
        public int UserId { get; set; }
        public User User { get; set; }
    }
}
