HEAD
# JobAccess - Inclusive Job Portal for Disabled People

A comprehensive frontend application built with React, Vite, and Tailwind CSS that provides an inclusive job portal specifically designed for people with disabilities.

## 🌟 Features

### Core Functionality
- **Job Listings**: Browse and search through disability-friendly job opportunities
- **Accessibility Filters**: Filter jobs by specific accessibility features
- **Resume Builder**: Step-by-step accessible resume creation with PDF download
- **Company Ratings**: View companies rated by their accessibility features
- **Sign Language Learning**: Educational videos for workplace sign language

### Accessibility Features
- High contrast text and colors
- Keyboard navigation support
- Screen reader compatibility
- Focus management
- ARIA labels and semantic HTML
- Responsive design for all devices

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jobaccess-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
jobaccess-frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── JobCard.jsx
│   │   ├── FilterSidebar.jsx
│   │   └── Modal.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Jobs.jsx
│   │   ├── JobDetails.jsx
│   │   ├── ResumeBuilder.jsx
│   │   ├── SignLanguage.jsx
│   │   └── CompanyRatings.jsx
│   ├── mock/               # Mock data files
│   │   ├── jobs.json
│   │   ├── companies.json
│   │   └── signlanguage.json
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 Technologies Used

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls
- **html2canvas** - Screenshot generation for PDF
- **jsPDF** - PDF generation

## 📱 Pages Overview

### 1. Home Page
- Hero section with call-to-action buttons
- Features showcase
- Statistics section
- Fully responsive design

### 2. Jobs Listing
- Search functionality
- Accessibility-based filtering
- Job type filtering
- Responsive job cards

### 3. Job Details
- Complete job information
- Accessibility features display
- Apply now modal
- Breadcrumb navigation

### 4. Resume Builder
- 5-step guided process
- Live preview
- PDF download functionality
- Accessibility accommodations section

### 5. Sign Language Learning
- Categorized video tutorials
- YouTube video integration
- Learning tips and resources
- Responsive video grid

### 6. Company Ratings
- Accessibility rating system (1-5 stars)
- Feature-based filtering
- Company information cards
- Rating criteria explanation

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Accessibility Features

### Visual Accessibility
- High contrast color scheme
- Large, readable fonts
- Clear visual hierarchy
- Alternative text for images

### Motor Accessibility
- Keyboard navigation support
- Large click targets
- Focus indicators
- Skip navigation links

### Cognitive Accessibility
- Clear, simple language
- Consistent navigation
- Progress indicators
- Error prevention and recovery

### Hearing Accessibility
- Sign language learning resources
- Visual feedback for audio content
- Captions support ready

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test accessibility features
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with accessibility-first principles
- Designed for inclusive employment opportunities
- Inspired by the need for equal workplace access

[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/kHcTVVd1)
 02d7f90c3c29091bd67bc6cff51860f6e1344f7a
