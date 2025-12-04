// Academy Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { Course, ZoomEvent } from '@/react-app/types';

export const academyService = {
  // Get all courses
  async getCourses(): Promise<Course[]> {
    const response = await apiClient.get<{ courses: Course[] }>(API_ENDPOINTS.ACADEMY_COURSES);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.courses;
  },

  // Get course by ID
  async getCourseById(id: string): Promise<Course> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.ACADEMY_COURSE_DETAIL, { id });
    const response = await apiClient.get<Course>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get upcoming events
  async getEvents(): Promise<ZoomEvent[]> {
    const response = await apiClient.get<{ events: ZoomEvent[] }>(API_ENDPOINTS.ACADEMY_EVENTS);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.events;
  },

  // Get event by ID
  async getEventById(id: string): Promise<ZoomEvent> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.ACADEMY_EVENT_DETAIL, { id });
    const response = await apiClient.get<ZoomEvent>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get learning progress
  async getProgress(): Promise<{ [courseId: string]: number }> {
    const response = await apiClient.get<{ progress: { [courseId: string]: number } }>(
      API_ENDPOINTS.ACADEMY_PROGRESS
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.progress;
  },
};



