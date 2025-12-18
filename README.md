# Inventory Management System

## Features

### Admin Dashboard
- **Inventory Management**: Full CRUD operations for products and stock levels
- **User Management**: Create, edit, and manage user accounts with role assignments
- **Role-Based Access Control (RBAC)**: Configure permissions and access levels
- **Sales Reports**: Comprehensive analytics and reporting tools
- **AI Forecasting**: Predictive analytics for inventory demand
- **Digital Receipts**: Generate and manage electronic receipts
- **Discount Management**: Create and control promotional discounts

### Manager Dashboard
- **Monitor Inventory**: Real-time inventory tracking and oversight
- **Approve/Reject Sales**: Review and authorize sales transactions
- **Restocking Alerts**: Automated notifications for low stock items
- **Track Sales**: Monitor sales performance and trends
- **Employee Performance**: View and analyze staff metrics
- **Settings**: Configure dashboard preferences

### Sales Dashboard
- **Process Sales**: Complete point-of-sale functionality
- **Check Inventory**: Real-time stock availability lookup
- **Customer Loyalty**: Manage loyalty programs and rewards
- **Digital Receipts**: Generate customer receipts
- **Manage Discounts**: Apply and track promotional offers
- **Sales History**: View transaction records

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express.js
- **Authentication**: Role-based user authentication system
- **UI/UX**: Responsive design with custom styling

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd "inventory management"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   node server.js
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Project Structure

```
inventory management/
├── index.html                 # Main login/landing page
├── server.js                  # Backend server
├── package.json               # Project dependencies
├── users.js                   # User management logic
├── script.js                  # Main scripts
├── style.css/styles.css       # Global stylesheets
├── admin-dashboard/           # Admin panel files
│   ├── admin-dashboard.html
│   ├── manage_inventory.html
│   ├── manage_users.html
│   ├── rbac.html
│   ├── sales_reports.html
│   ├── ai_forecasting.html
│   └── digital-receipt.html
├── manager-dashboard/         # Manager panel files
│   ├── manager-dashboard.html
│   ├── monitor_inventory.html
│   ├── approve_reject.html
│   ├── restocking_alerts.html
│   ├── track_sales.html
│   └── employee_performance.html
└── sales-dashboard/           # Sales panel files
    ├── sales-dashboard.html
    ├── process_sales.html
    ├── check_inventory.html
    ├── customer-loyalty.html
    └── manage-discounts.html
```

## Usage

### Login
1. Access the system through the main `index.html` page
2. Enter your credentials
3. You'll be redirected to the appropriate dashboard based on your role

### Role-Based Access
- **Admin**: Full system access including user management and system configuration
- **Manager**: Oversight capabilities including approval workflows and performance monitoring
- **Sales**: Front-line sales operations and customer interaction tools

## Features in Detail

### AI Forecasting
Uses predictive algorithms to forecast inventory needs based on historical data and trends.

### Digital Receipts
Paperless receipt generation with email delivery options for eco-friendly operations.

### Customer Loyalty
Track customer purchases and reward repeat business with integrated loyalty programs.

### Restocking Alerts
Automated notifications when inventory levels fall below predetermined thresholds.

## Dependencies

Check `package.json` for the complete list of dependencies.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

[Specify your license here]

## Support

For issues or questions, please create an issue in the repository or contact the development team.

## Future Enhancements

- Mobile application support
- Advanced analytics dashboard
- Multi-location inventory tracking
- Integration with external e-commerce platforms
- Barcode/QR code scanning
- Automated reordering system
