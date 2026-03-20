// import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { HomeLayout } from "./home/layouts/HomeLayout";
import { HomePage } from "./home/pages/HomePage";
import { AuthLayout } from './auth/layouts/AuthLayout';
import { LoginPage } from "./auth/pages/login/LoginPage";
import { RegisterPage } from "./auth/pages/register/RegisterPage";
import { UniversityLayout } from "./university/layouts/UniversityLayout";
import { HomeUniPage } from "./university/pages/home/HomeUniPage";
import { SubjectsPage } from "./university/pages/subjects/SubjectsPage";
import { CareersPage } from "./university/pages/careers/CareersPage";
import { EvaluationsPage } from "./university/pages/evaluations/EvaluationsPage";
import { ContactsPage } from "./university/pages/contacts/ContactsPage";
import { SchedulesPage } from "./university/pages/schedule/SchedulesPage";
import { ResourcesPage } from "./university/pages/resources/ResourcesPage";
import { CareerDetailPage } from "./university/pages/careers/CareerDetailPage";
import { SubjectDetailPage } from "./university/pages/subjects/SubjectDetailPage";
import { ScheduleDetailPage } from "./university/pages/schedule/ScheduleDetailPage";
import { EvaluationDetailPage } from "./university/pages/evaluations/EvaluationDetailPage";
import { ResourceDetailPage } from "./university/pages/resources/ResourceDetailPage";
import { ContactDetailPage } from "./university/pages/contacts/ContactDetailPage";

// const AuthLayout = lazy(() => import("./auth/layouts/AuthLayout"));

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/university",
        element: <UniversityLayout />,
        children: [
          {
            index: true,
            element: <HomeUniPage />,
          },
          {
            path: "careers",
            children: [
              {
                index: true,
                element: <CareersPage />,
              },
              {
                path: ":careerId",
                element: <CareerDetailPage />,
              },
            ],
          },
          {
            path: "subjects",
            children: [
              {
                index: true,
                element: <SubjectsPage />,
              },
              {
                path: ":subjectId",
                element: <SubjectDetailPage />,
              },
            ],
          },
          {
            path: "schedules",
            children: [
              {
                index: true,
                element: <SchedulesPage />,
              },
              {
                path: ":scheduleId",
                element: <ScheduleDetailPage />,
              },
            ],
          },
          {
            path: "evaluations",
            children: [
              {
                index: true,
                element: <EvaluationsPage />,
              },
              {
                path: ":evaluationId",
                element: <EvaluationDetailPage />,
              },
            ],
          },
          {
            path: "resources",
            children: [
              {
                index: true,
                element: <ResourcesPage />,
              },
              {
                path: ":resourceId",
                element: <ResourceDetailPage />,
              },
            ],
          },
          {
            path: "contacts",
            children: [
              {
                index: true,
                element: <ContactsPage />,
              },
              {
                path: ":contactId",
                element: <ContactDetailPage />,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "/auth",
    element:  <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/auth/login" />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" />,
  },
]);
