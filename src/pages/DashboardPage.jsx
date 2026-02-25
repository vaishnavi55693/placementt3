import { useEffect, useMemo, useState } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "../components/ui/card";

const readinessScore = 72;
const readinessMax = 100;

const skillData = [
  { skill: "DSA", score: 75 },
  { skill: "System Design", score: 60 },
  { skill: "Communication", score: 80 },
  { skill: "Resume", score: 85 },
  { skill: "Aptitude", score: 70 }
];

const upcomingAssessments = [
  { title: "DSA Mock Test", schedule: "Tomorrow, 10:00 AM" },
  { title: "System Design Review", schedule: "Wed, 2:00 PM" },
  { title: "HR Interview Prep", schedule: "Friday, 11:00 AM" }
];

const weekActivity = [
  { day: "Mon", active: true },
  { day: "Tue", active: true },
  { day: "Wed", active: false },
  { day: "Thu", active: true },
  { day: "Fri", active: true },
  { day: "Sat", active: false },
  { day: "Sun", active: true }
];

function DashboardPage() {
  const [animateProgress, setAnimateProgress] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateProgress(true), 120);
    return () => clearTimeout(timer);
  }, []);

  const radius = 72;
  const circumference = useMemo(() => 2 * Math.PI * radius, [radius]);
  const targetOffset = useMemo(
    () => circumference - (readinessScore / readinessMax) * circumference,
    [circumference]
  );

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Dashboard</h2>
        <p className="mt-1 text-sm text-slate-600">Your placement readiness overview for this week.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
            <CardDescription>Current confidence level across core placement tracks.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <div className="relative h-52 w-52">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 180 180" role="img" aria-label="Readiness score">
                <circle cx="90" cy="90" r={radius} stroke="#E2E8F0" strokeWidth="14" fill="none" />
                <circle
                  cx="90"
                  cy="90"
                  r={radius}
                  stroke="hsl(245 58% 51%)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={animateProgress ? targetOffset : circumference}
                  className="transition-all duration-1000 ease-in-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-bold text-slate-900">72/100</span>
                <span className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
                  Readiness Score
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skill Breakdown</CardTitle>
            <CardDescription>Radar view of your performance by preparation category.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillData}>
                  <PolarGrid stroke="#CBD5E1" />
                  <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12, fill: "#475569" }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Skill"
                    dataKey="score"
                    stroke="hsl(245 58% 51%)"
                    fill="hsl(245 58% 51%)"
                    fillOpacity={0.35}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Continue Practice</CardTitle>
            <CardDescription>Pick up where you left off to maintain momentum.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Last Topic</p>
              <p className="text-lg font-semibold text-slate-900">Dynamic Programming</p>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
                <span>Progress</span>
                <span>3/10 completed</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-[30%] rounded-full bg-primary" />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700">
              Continue
            </button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Goals</CardTitle>
            <CardDescription>Consistency tracker for your current week.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm text-slate-600">
                <span>Problems Solved: 12/20 this week</span>
                <span>60%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-[60%] rounded-full bg-primary" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              {weekActivity.map((item) => (
                <div key={item.day} className="flex flex-col items-center gap-1">
                  <span
                    className={[
                      "h-7 w-7 rounded-full border",
                      item.active ? "border-primary bg-primary" : "border-slate-300 bg-white"
                    ].join(" ")}
                  />
                  <span className="text-xs text-slate-500">{item.day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Assessments</CardTitle>
            <CardDescription>Scheduled evaluations lined up for your next sessions.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {upcomingAssessments.map((assessment) => (
                <li
                  key={assessment.title}
                  className="flex flex-col rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-sm font-medium text-slate-900">{assessment.title}</span>
                  <span className="text-sm text-slate-600">{assessment.schedule}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export default DashboardPage;
