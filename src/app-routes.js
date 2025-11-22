import {
  HomePage,
  TasksPage,
  ProfilePage,
  FormPage,
  AddTicketPage,
  CreateNewTicketPage,
  TicketDetailPage,
  SettingsPage,
  CustomerPage,
  AddCustomerPage,
} from "./pages";
import { withNavigationWatcher } from "./contexts/navigation";

const routes = [
  {
    path: "/profile",
    element: ProfilePage,
  },
  {
    path: "/home",
    element: HomePage,
  },
  {
    path: "/settings",
    element: SettingsPage,
  },
];

export default routes.map((route) => {
  return {
    ...route,
    element: withNavigationWatcher(route.element, route.path),
  };
});
