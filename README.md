# ITTechGenie Employee IT Support Portal

## Project Overview

The ITTechGenie Employee IT Support Portal is a web-based application developed to help employees submit and track IT support requests efficiently. The portal enables users to create support tickets, assign priorities, monitor ticket status, and maintain ticket records using browser storage.

This project is developed as a collaborative team project using GitHub, GitHub Actions, AWS, Terraform, Apache, and Nginx.

---

## Features

### Ticket Management
- Create IT support tickets
- Auto-generate unique Ticket IDs
- Track ticket lifecycle
- Manage ticket status

### Employee Support Form
- Employee Name
- Issue Category
- Issue Description
- Priority Selection

### Status Tracking
- Open
- In Progress
- Resolved

### Data Persistence
- Local Storage support
- Data retained after browser refresh

### Validation
- Required field validation
- Prevents empty ticket submissions

### Responsive Design
- Mobile-friendly UI
- Responsive layout

---

## Technology Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript | Functionality |
| Git | Version Control |
| GitHub | Source Code Management |
| GitHub Actions | CI/CD |
| AWS | Cloud Hosting |
| Terraform | Infrastructure as Code |
| Apache | Web Server |
| Nginx | Reverse Proxy |

---

## Project Structure

```text
IT-TechGenie-Employee-IT-Support-Portal/
│
├── index.html
├── style.css
├── script.js
│
├── tests/
│
├── terraform/
│
├── apache/
│
├── nginx/
│
├── deployment/
│
└── .github/
    └── workflows/
```

---

## Team Members and Responsibilities

| Team Member | Responsibility |
|------------|---------------|
| Kamal Sharma | Application Development |
| Prateek Pandey | Git & GitHub Management |
| Bhavana | CI/CD & Testing |
| N Balakumar | AWS & Terraform |
| Divya | Apache, Nginx, Deployment & Rollback |

---

## Application Workflow

1. Employee submits a support request.
2. System generates a unique Ticket ID.
3. Ticket is added to the support dashboard.
4. Status is initially set to Open.
5. Support team updates status to In Progress.
6. Ticket is marked Resolved after issue resolution.
7. Ticket data is stored in Local Storage.

---

## Git Workflow

### Feature Branches

- main
- kamal-feature
- prateek-feature
- bhavana-feature
- balakumar-feature
- divya-feature

### Development Process

1. Create feature branch.
2. Implement assigned task.
3. Commit changes.
4. Push branch to GitHub.
5. Create Pull Request.
6. Review and merge into main.

---

## Testing

The application has been tested for:

- Ticket creation
- Ticket ID generation
- Status updates
- Input validation
- Local Storage persistence
- Responsive user interface

---

## Future Enhancements

- Backend integration
- Database support
- Email notifications
- User authentication
- Admin dashboard
- Ticket analytics

---

## Repository

GitHub Repository:

https://github.com/Kamalsharma209/IT-TechGenie-Employee-IT-Support-Portal

---

## Author

Team ITTechGenie

Developed as part of the Employee IT Support Portal Project.
