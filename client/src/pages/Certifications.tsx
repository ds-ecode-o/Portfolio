import CertificationCard from "@/components/CertificationCard";

export default function Certifications() {
  const certifications = [
    {
      title: "Machine Learning Specialization",
      organization: "Coursera",
      date: "2024",
    },
    {
      title: "Deep Learning Fundamentals",
      organization: "Udacity",
      date: "2024",
    },
    {
      title: "React Advanced Patterns",
      organization: "Frontend Masters",
      date: "2023",
    },
    {
      title: "Python for Data Science",
      organization: "edX",
      date: "2023",
    },
    {
      title: "AWS Cloud Practitioner",
      organization: "Amazon Web Services",
      date: "2024",
    },
    {
      title: "Full Stack Web Development",
      organization: "Udemy",
      date: "2023",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gradient-primary">Certifications</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional certifications and courses completed to enhance my skills
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CertificationCard {...cert} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
