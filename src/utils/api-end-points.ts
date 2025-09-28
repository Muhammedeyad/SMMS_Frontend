const API_VERSION_v1 = import.meta.env.VITE_API_VERSION;

export const API_END_POINTS = {
  AUTH: {
    REFRESH_TOKEN: `${API_VERSION_v1}/auth/refresh-token`,
    DEVOTEE_LOGIN: `${API_VERSION_v1}/auth/devotee-login`,
    ADMIN_LOGIN: `${API_VERSION_v1}/auth/admin-login`,
    GET_RBAC_DATA: `${API_VERSION_v1}/rbac/role/`,
    MENU_ACCESS: '/menu-access',
    GET_USER_DATA: `${API_VERSION_v1}/user/`,
    GET_USER_ROLES: `${API_VERSION_v1}/rbac/user/`,
    ROLES: '/roles',
    GET_BRANCHES_BY_USER: `${API_VERSION_v1}/branches/user/`,
  },
  COMMON: {
    GET_ALL_STATES: `${API_VERSION_v1}/lookups/states`,
    GET_ALL_OCCUPATIONS: `${API_VERSION_v1}/lookups/occupations`,
    GET_ALL_RELATIONS: `${API_VERSION_v1}/lookups/relationship-types`,
  },
  DEVOTEE: {
    REGISTER: {
      PERSONAL_DETAILS: `${API_VERSION_v1}/devotees/`,
      PROFESSIONAL_DETAILS: `${API_VERSION_v1}/devotees/professional-details`,
      JATAGAM_NATIVITY_DETAILS: `${API_VERSION_v1}/devotees/jatakam-nativity-details`,
      ADDITIONAL_DETAILS: `${API_VERSION_v1}/devotees/additional-details`,
      FAMILY_DETAILS: `${API_VERSION_v1}/devotees/family-members`,
      ADD_FAMILY_MEMBER: `${API_VERSION_v1}/devotees/family`,
    },
    GET_DEVOTEE_CATEGORY: `${API_VERSION_v1}/lookups/devotee-categories`,
    GET_DEVOTEE_TYPE: `${API_VERSION_v1}/lookups/devotee-types`,
    GET_DEVOTEE_DETAILS: `${API_VERSION_v1}/devotees`,
    GET_ALL_DEVOTEES: `${API_VERSION_v1}/devotees/all`,
    SEARCH_DEVOTEES: `${API_VERSION_v1}/devotees/search`,
    UPDATE_DEVOTEE_DETAILS: `${API_VERSION_v1}/devotees`,
    DELETE_DEVOTEE: `${API_VERSION_v1}/devotee/delete`,
    // Update endpoints for specific sections
    UPDATE_PROFESSIONAL_DETAILS: `${API_VERSION_v1}/devotees/professional-details`,
    UPDATE_ADDITIONAL_DETAILS: `${API_VERSION_v1}/devotees/additional-details`,
    UPDATE_JATAGAM_NATIVITY_DETAILS: `${API_VERSION_v1}/devotees/jatakam-nativity-details`,
  },
  POOJA: {
    SEARCH_POOJA: `${API_VERSION_v1}/pooja/search`,
    CREATE_POOJA_BOOKING: `${API_VERSION_v1}/pooja/booking`,
    POOJA_PAYMENT: `${API_VERSION_v1}/pooja/payment-receipt`,
  },
};
