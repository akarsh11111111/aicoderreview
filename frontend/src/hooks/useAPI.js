import { useQuery } from '@tanstack/react-query';
import { reviewAPI, analyticsAPI, repositoryAPI, securityAPI } from '../services/api';

export const useReviews = (params = {}) => {
  return useQuery({
    queryKey: ['reviews', params],
    queryFn: () => reviewAPI.getReviews(params),
    staleTime: 1000 * 60 * 2,
  });
};

export const useReviewById = (id) => {
  return useQuery({
    queryKey: ['review', id],
    queryFn: () => reviewAPI.getReviewById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
};

export const useReviewTimeline = (id) => {
  return useQuery({
    queryKey: ['timeline', id],
    queryFn: () => reviewAPI.getTimeline(id),
    enabled: !!id,
  });
};

export const useReviewAgents = (id) => {
  return useQuery({
    queryKey: ['agents', id],
    queryFn: () => reviewAPI.getAgents(id),
    enabled: !!id,
  });
};

export const useDashboard = () => {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: () => analyticsAPI.getDashboard(),
    staleTime: 1000 * 60 * 5,
  });
};

export const useAnalyticsCharts = () => {
  return useQuery({
    queryKey: ['charts'],
    queryFn: () => analyticsAPI.getCharts(),
    staleTime: 1000 * 60 * 5,
  });
};

export const useRepositories = () => {
  return useQuery({
    queryKey: ['repositories'],
    queryFn: () => repositoryAPI.getRepositories(),
    staleTime: 1000 * 60 * 5,
  });
};

export const useSecurityIssues = (params = {}) => {
  return useQuery({
    queryKey: ['security-issues', params],
    queryFn: () => securityAPI.getIssues(params),
    staleTime: 1000 * 60 * 2,
  });
};
