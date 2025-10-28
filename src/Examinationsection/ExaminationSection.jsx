import React from "react";
import "./ExaminationSection.css";
import { CalendarDays } from "lucide-react";

const ExaminationSection = () => {
  // Get today's date dynamically
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const exams = [
    {
      date: formattedDate, // today's date
      title: "Level 1 Exam",
      details: ["Registration ongoing"],
    },
    {
      date: "Nov - Dec 2025",
      title: "Level 2 Exam",
      details: ["Applications open soon"],
    },
    {
      date: "2026",
      title: "Level 3 (Graduation)",
      details: ["Details coming soon"],
    },
  ];

  return (
    <section className="exam-section">
      <div className="exam-left">
        <h2>Upcoming Examinations</h2>
        <p>Enquire about the examination & register for the exams</p>
      </div>

      <div className="exam-right">
        {exams.map((exam, index) => (
          <div className="exam-card" key={index}>
            <div className="exam-icon">
              <CalendarDays size={32} strokeWidth={2} />
            </div>
            <div className="exam-text">
              <h3>{exam.date}</h3>
              <p className="exam-title">{exam.title}</p>
              {exam.details.map((line, i) => (
                <p key={i} className="exam-detail">
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExaminationSection;
