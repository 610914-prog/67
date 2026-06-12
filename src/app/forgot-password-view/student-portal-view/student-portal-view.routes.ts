import { Routes } from '@angular/router';

import { StudentPortalViewComponent } from './student-portal-view.component';
import { StudentHomeViewComponent } from './student-home-view/student-home-view.component';
import { StudentCoursesView1Component } from './student-courses-view-1/student-courses-view-1.component';
import { StudentAssignmentsViewComponent } from './student-assignments-view/student-assignments-view.component';
import { StudentProfileView1Component } from './student-profile-view-1/student-profile-view-1.component';
import { TeacherHomeViewComponent } from './teacher-home-view/teacher-home-view.component';
import { TeacherStudentsView1Component } from './teacher-students-view-1/teacher-students-view-1.component';
import { TeacherAssignmentsViewComponent } from './teacher-assignments-view/teacher-assignments-view.component';
import { TeacherProfileViewComponent } from './teacher-profile-view/teacher-profile-view.component';
import { AdminHomeView1Component } from './admin-home-view-1/admin-home-view-1.component';
import { AdminStudentsView1Component } from './admin-students-view-1/admin-students-view-1.component';
import { AdminTeachersViewComponent } from './admin-teachers-view/admin-teachers-view.component';
import { AdminSettingsView1Component } from './admin-settings-view-1/admin-settings-view-1.component';

export const routes: Routes = [
  { path: '', component: StudentPortalViewComponent, children: [
      { path: '', redirectTo: 'student-home-view', pathMatch: 'full' },
      { path: 'student-home-view', component: StudentHomeViewComponent, data: { text: 'Student-Home-View' } },
      { path: 'student-courses-view-1', component: StudentCoursesView1Component, data: { text: 'Student-Courses-View-1' } },
      { path: 'student-assignments-view', component: StudentAssignmentsViewComponent, data: { text: 'Student-Assignments-View' } },
      { path: 'student-profile-view-1', component: StudentProfileView1Component, data: { text: 'Student-Profile-View-1' } },
      { path: 'teacher-home-view', component: TeacherHomeViewComponent, data: { text: 'Teacher-Home-View' } },
      { path: 'teacher-students-view-1', component: TeacherStudentsView1Component, data: { text: 'Teacher-Students-View-1' } },
      { path: 'teacher-assignments-view', component: TeacherAssignmentsViewComponent, data: { text: 'Teacher-Assignments-View' } },
      { path: 'teacher-profile-view', component: TeacherProfileViewComponent, data: { text: 'Teacher-Profile-View' } },
      { path: 'admin-home-view-1', component: AdminHomeView1Component, data: { text: 'Admin-Home-View-1' } },
      { path: 'admin-students-view-1', component: AdminStudentsView1Component, data: { text: 'Admin-Students-View-1' } },
      { path: 'admin-teachers-view', component: AdminTeachersViewComponent, data: { text: 'Admin-Teachers-View' } },
      { path: 'admin-settings-view-1', component: AdminSettingsView1Component, data: { text: 'Admin-Settings-View-1' } },
    ]
  },
];
