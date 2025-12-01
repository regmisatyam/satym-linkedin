# LinkedIn-Style Portfolio Website

This is a personal portfolio website designed to match LinkedIn's profile page design.

## 🌐 Live Development Server
**URL**: http://localhost:3000

## 📋 Features Implemented

### ✅ LinkedIn Navigation Bar
- Logo with search functionality
- Navigation icons: Home, My Network, Jobs, Messaging, Notifications, Me, For Business
- Premium CTA button
- Badge notifications
- Responsive design

### ✅ Profile Card
- Cover photo (customizable gradient background)
- Profile picture (overlapping the cover photo)
- Name with verification badge
- Current position/company
- Location and contact info link
- Website link
- Followers and connections count
- Action buttons (Open to, Add profile section, Enhance profile, Resources)
- "Open to volunteer" section
- "Show recruiters" section

### ✅ About Section
- Professional biography
- Skills overview
- Clean, readable format

### ✅ Activity Section
- Recent posts and interactions
- Engagement metrics (reactions, comments)
- "Show all activity" button

### ✅ Experience Section
- Job title, company, and employment type
- Duration and location
- Detailed job descriptions
- Multiple work experiences

### ✅ Education Section
- School/University name
- Degree and field of study
- Duration
- Additional details (GPA, activities)

### ✅ Skills Section
- Top skills with endorsement counts
- "Show all skills" functionality

### ✅ Sidebar Components
- Profile language
- Public profile URL
- Resources section
- Creator mode toggle
- My network link

## 🎨 Design Features
- Authentic LinkedIn color scheme (#0a66c2 for primary blue)
- LinkedIn background color (#f3f2ef)
- Proper spacing and typography matching LinkedIn
- Border styles and shadows matching LinkedIn
- Hover effects on all interactive elements
- Responsive layout with sticky sidebar

## 📱 Responsive Design
- Desktop: Full layout with sidebar
- Mobile/Tablet: Stacked layout (sidebar hidden on small screens)

## 🚫 Excluded Elements (as requested)
- ❌ No "Who viewed your profile" section
- ❌ No ads/sponsored content
- ❌ No edit buttons or editable functionality
- ❌ No mobile bottom navigation

## 📝 How to Customize

### Update Profile Information
Edit the following files:
- `app/components/ProfileCard.tsx` - Name, title, company, location
- `app/components/AboutSection.tsx` - Biography and introduction
- `app/components/ExperienceSection.tsx` - Work experience details
- `app/components/EducationSection.tsx` - Educational background
- `app/components/SkillsSection.tsx` - Skills and endorsements
- `app/components/ActivitySection.tsx` - Recent activities

### Update Profile Picture
Replace the emoji (👨‍💻) in `ProfileCard.tsx` with:
```tsx
<img src="/path-to-your-image.jpg" alt="Profile" className="w-full h-full object-cover" />
```

### Update Cover Photo
Modify the gradient in `ProfileCard.tsx`:
```tsx
<div className="h-[200px] bg-gradient-to-br from-slate-400 to-slate-500"></div>
```
Replace with an image:
```tsx
<img src="/cover-photo.jpg" alt="Cover" className="h-[200px] w-full object-cover" />
```

## 🛠️ Tech Stack
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Emoji (can be replaced with icon libraries)

## 🚀 Running the Project
```bash
npm run dev    # Development server
npm run build  # Production build
npm start      # Production server
```

## 📂 Project Structure
```
app/
├── components/
│   ├── LinkedInNav.tsx         # Top navigation
│   ├── ProfileCard.tsx         # Main profile card with cover photo
│   ├── AboutSection.tsx        # About/Bio section
│   ├── ActivitySection.tsx     # Activity feed
│   ├── ExperienceSection.tsx   # Work experience
│   ├── EducationSection.tsx    # Education history
│   ├── SkillsSection.tsx       # Skills and endorsements
│   └── Sidebar.tsx             # Right sidebar
├── globals.css                 # Global styles
├── layout.tsx                  # Root layout
└── page.tsx                    # Main page

## 📸 Components Breakdown

### LinkedInNav
- Fixed top navigation bar
- Search functionality
- Navigation menu items
- Badge notifications

### ProfileCard
- Cover photo with camera icon
- Circular profile picture
- Name, title, location
- Action buttons
- Call-to-action sections

### AboutSection
- Professional summary
- Skills highlight

### ActivitySection
- Recent posts
- Engagement metrics

### ExperienceSection
- Multiple work experiences
- Job details and descriptions

### EducationSection
- Educational background
- Degrees and certifications

### SkillsSection
- Top skills
- Endorsement counts

### Sidebar
- Profile settings
- Quick links
- Additional resources
```

## 🎯 Next Steps for Customization
1. Add your actual profile photo
2. Update all text content with your real information
3. Add real social media links
4. Customize colors if needed
5. Add more sections (Projects, Publications, Certifications)
6. Implement actual functionality for buttons

## 💡 Tips
- All emoji icons can be replaced with SVG icons or icon libraries (Heroicons, Lucide, etc.)
- The layout uses LinkedIn's actual spacing and sizing conventions
- Color scheme matches LinkedIn's brand guidelines
- All sections are modular and can be easily rearranged or removed

---
Built with ❤️ using Next.js and Tailwind CSS

