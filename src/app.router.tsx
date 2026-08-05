import { lazy, Suspense, type JSX } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { AuthenticatedGuard } from "./auth/guards/AuthenticatedGuard";
import { GuestGuard } from "./auth/guards/GuestGuard";
import { FullPageLoader } from "./components/custom/FullPageLoader";

const HomeLayout = lazy(() =>
  import("./home/layouts/HomeLayout").then((m) => ({ default: m.HomeLayout })),
);
const HomePage = lazy(() =>
  import("./home/pages/HomePage").then((m) => ({ default: m.HomePage })),
);
const AuthLayout = lazy(() =>
  import("./auth/layouts/AuthLayout").then((m) => ({ default: m.AuthLayout })),
);
const LoginPage = lazy(() =>
  import("./auth/pages/login/LoginPage").then((m) => ({ default: m.LoginPage })),
);
const RegisterPage = lazy(() =>
  import("./auth/pages/register/RegisterPage").then((m) => ({ default: m.RegisterPage })),
);
const UniversityLayout = lazy(() =>
  import("./university/layouts/UniversityLayout").then((m) => ({
    default: m.UniversityLayout,
  })),
);
const HomeUniPage = lazy(() =>
  import("./university/pages/home/HomeUniPage").then((m) => ({
    default: m.HomeUniPage,
  })),
);

const SubjectsPage = lazy(() =>
  import("./university/pages/subjects/SubjectsPage").then((m) => ({
    default: m.SubjectsPage,
  })),
);
const CareersPage = lazy(() =>
  import("./university/pages/careers/CareersPage").then((m) => ({
    default: m.CareersPage,
  })),
);
const CareerDetailPage = lazy(() =>
  import("./university/pages/careers/CareerDetailPage").then((m) => ({
    default: m.CareerDetailPage,
  })),
);
const CareerPlanPage = lazy(() =>
  import("./university/pages/careers/CareerPlanPage").then((m) => ({
    default: m.CareerPlanPage,
  })),
);
const SchedulesPage = lazy(() =>
  import("./university/pages/schedule/SchedulesPage").then((m) => ({
    default: m.SchedulesPage,
  })),
);
const ScheduleDetailPage = lazy(() =>
  import("./university/pages/schedule/ScheduleDetailPage").then((m) => ({
    default: m.ScheduleDetailPage,
  })),
);
const EvaluationsPage = lazy(() =>
  import("./university/pages/evaluations/EvaluationsPage").then((m) => ({
    default: m.EvaluationsPage,
  })),
);
const EvaluationDetailPage = lazy(() =>
  import("./university/pages/evaluations/EvaluationDetailPage").then((m) => ({
    default: m.EvaluationDetailPage,
  })),
);
const ContactsPage = lazy(() =>
  import("./university/pages/contacts/ContactsPage").then((m) => ({
    default: m.ContactsPage,
  })),
);
const ContactDetailPage = lazy(() =>
  import("./university/pages/contacts/ContactDetailPage").then((m) => ({
    default: m.ContactDetailPage,
  })),
);
const ResourcesPage = lazy(() =>
  import("./university/pages/resources/ResourcesPage").then((m) => ({
    default: m.ResourcesPage,
  })),
);
const ResourceDetailPage = lazy(() =>
  import("./university/pages/resources/ResourceDetailPage").then((m) => ({
    default: m.ResourceDetailPage,
  })),
);

const PlanningLayout = lazy(() =>
  import("./tasks/layouts/PlanningLayout").then((m) => ({
    default: m.PlanningLayout,
  })),
);

const PlanningPage = lazy(() =>
  import("./tasks/pages/home/HomePlannig").then((m) => ({
    default: m.HomePlanning,
  })),
);

const TasksPage = lazy(() =>
  import("./tasks/pages/tasks/TasksPage").then((m) => ({
    default: m.TasksPage,
  })),
);

const GoalsPage = lazy(() =>
  import("./goals/pages/GoalsPage").then((m) => ({
    default: m.GoalsPage,
  })),
);

const CategoriesPage = lazy(() =>
  import("./categories/pages/CategoriesPage").then((m) => ({
    default: m.CategoriesPage,
  })),
);

const withSuspense = (Component: JSX.Element) => (
  <Suspense fallback={<FullPageLoader />}>{Component}</Suspense>
);

export const appRouter = createBrowserRouter([
  // Alias routes for convenience
  {
    path: "/login",
    element: <Navigate to="/auth/login" replace />,
  },
  {
    path: "/register",
    element: <Navigate to="/auth/register" replace />,
  },

  // Private routes (protected by AuthenticatedGuard)
  {
    element: <AuthenticatedGuard />,
    children: [
      {
        path: "/",
        element: withSuspense(<HomeLayout />),
        children: [
          {
            index: true,
            element: withSuspense(<HomePage />),
          },
          {
            path: "university",
            element: withSuspense(<UniversityLayout />),
            children: [
              {
                index: true,
                element: withSuspense(<HomeUniPage />),
              },
              {
                path: "careers",
                children: [
                  {
                    index: true,
                    element: withSuspense(<CareersPage />),
                  },
                  {
                    path: ":careerId",
                    element: withSuspense(<CareerDetailPage />),
                  },
                  {
                    path: ":careerId/plan",
                    element: withSuspense(<CareerPlanPage />),
                  },
                ],
              },
              {
                path: "subjects",
                children: [
                  {
                    index: true,
                    element: withSuspense(<SubjectsPage />),
                  },
                ],
              },
              {
                path: "schedules",
                children: [
                  {
                    index: true,
                    element: withSuspense(<SchedulesPage />),
                  },
                  {
                    path: ":scheduleId",
                    element: withSuspense(<ScheduleDetailPage />),
                  },
                ],
              },
              {
                path: "evaluations",
                children: [
                  {
                    index: true,
                    element: withSuspense(<EvaluationsPage />),
                  },
                  {
                    path: ":evaluationId",
                    element: withSuspense(<EvaluationDetailPage />),
                  },
                ],
              },
              {
                path: "resources",
                children: [
                  {
                    index: true,
                    element: withSuspense(<ResourcesPage />),
                  },
                  {
                    path: ":resourceId",
                    element: withSuspense(<ResourceDetailPage />),
                  },
                ],
              },
              {
                path: "contacts",
                children: [
                  {
                    index: true,
                    element: withSuspense(<ContactsPage />),
                  },
                  {
                    path: ":contactId",
                    element: withSuspense(<ContactDetailPage />),
                  },
                ],
              },
            ],
          },
          {
            path: 'planning',
            element: withSuspense(<PlanningLayout />),
            children: [
              {
                index: true,
                element: withSuspense(<PlanningPage />),
              },
              {
                path: "tasks",
                children: [
                  {
                    index: true,
                    element: withSuspense(<TasksPage />),
                  },
                ],
              },
              {
                path: "goals",
                children: [
                  {
                    index: true,
                    element: withSuspense(<GoalsPage />),
                  },
                ],
              },

            ],
          },
          {
            path: "/settings/categories",
            children: [
              {
                index: true,
                element: withSuspense(<CategoriesPage />),
              },
            ],
          },
        ],
      },
    ],
  },

  // Guest auth routes (protected by GuestGuard)
  {
    element: <GuestGuard />,
    children: [
      {
        path: "/auth",
        element: withSuspense(<AuthLayout />),
        children: [
          {
            index: true,
            element: <Navigate to="/auth/login" replace />,
          },
          {
            path: "login",
            element: withSuspense(<LoginPage />),
          },
          {
            path: "register",
            element: withSuspense(<RegisterPage />),
          },
        ],
      },
    ],
  },

  // Fallback route
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
