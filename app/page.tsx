import LinkedInNav from './components/LinkedInNav';
import ProfileCard from './components/ProfileCard';
import AboutSection from './components/AboutSection';
import ActivitySection from './components/ActivitySection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import SkillsSection from './components/SkillsSection';
import Sidebar from './components/Sidebar';
import BottomMessageSection from './components/BottomMessageSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f3f2ef]">
      {/* LinkedIn Navigation */}
      <LinkedInNav />
      
      {/* Main Content Area */}
      <main className="max-w-[1128px] mx-auto px-4 py-6 pb-20 md:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_316px] gap-6">
          {/* Left Column - Main Content */}
          <div>
            <ProfileCard />
            <AboutSection />
            <ActivitySection />
            <ExperienceSection />
            <EducationSection />
            <SkillsSection />
          </div>
          
          {/* Right Column - Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-[68px]">
              <Sidebar />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Messaging Section */}
      <BottomMessageSection />
    </div>
  );
}
