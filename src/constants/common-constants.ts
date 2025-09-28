export const pathname = {
  AUTH: {
    LOGIN: '/',
    ADMIN_LOGIN: '/admin',
  },
  DEVOTEE: {
    REGISTER: '/devotee-register',
    INFORMATION: '/devotee-information',
    MANAGEMENT: '/devotee-management',
    CREATE_BY_BRANCH: '/devotee-management/:type',
    CREATE_BY_BRANCH_FORM: '/devotee-management/create',
    UPDATE_BY_BRANCH: '/devotee-management/:type/:id',
    UPDATE_BY_BRANCH_FORM: '/devotee-management/edit/',
  },
  POOJA: {
    BOOKING: '/pooja-booking',
    CALENDAR: '/pooja-calendar',
    RECEIPTS: '/pooja-receipts',
    DONATION: '/donation',
    PRASAD: '/prasad',
  },
  ADMIN: {
    BRANCH: '/branch',
    CAMP: '/camp',
    TRUST: '/trust',
    POOJA_MANAGEMENT: '/pooja-management',
    USER: '/user',
    DONATION: '/donation',
    BANK_ACCOUNT: '/bank-account',
  },
};

export const MENU_DATA = {
  DEVOTEE: {
    REGISTER: 'Devotee Register',
    MANAGEMENT: 'Devotee Management',
  },
  POOJA: {
    BOOKING: 'Pooja Booking',
    CALENDAR: 'Pooja Calendar',
    RECEIPTS: 'Pooja Receipts',
    DONATION: 'Donation',
    PRASAD: 'Prasad',
  },
  ADMIN: {
    BRANCH: 'Branch',
    CAMP: 'Camp',
    TRUST: 'Trust',
    POOJA_MANAGEMENT: 'Pooja Management',
    USER: 'User',
    DONATION: 'Donation',
    BANK_ACCOUNT: 'Bank Account',
  },
};

// STUB RBAC data
export const rbacData = {
  user_id: 11,
  role_id: 3,
  role_name: 'Devotee',
  menus: [
    {
      id: 1,
      menu_name: 'Devotee',
      menu_slug: 'devotee',
      menu_url: '/devotee',
      menu_class_icon: null,
      module_name: 'Devotee',
      display_order: 1,
      is_active: 1,
      sub_menus: [
        {
          id: 1,
          sub_menu_name: 'Devotee Register',
          sub_menu_slug: 'devotee_register',
          sub_menu_url: '/devotee-register',
          sub_menu_class_icon: null,
          order: 1,
          is_active: 1,
        },
      ],
    },
    {
      id: 2,
      menu_name: 'Pooja',
      menu_slug: 'pooja',
      menu_url: '/pooja',
      menu_class_icon: null,
      module_name: 'Devotee',
      display_order: 2,
      is_active: 1,
      sub_menus: [
        {
          id: 3,
          sub_menu_name: 'Pooja Booking',
          sub_menu_slug: 'pooja_booking',
          sub_menu_url: '/pooja-booking',
          sub_menu_class_icon: null,
          order: 1,
          is_active: 1,
        },
        {
          id: 4,
          sub_menu_name: 'Pooja calendar',
          sub_menu_slug: 'pooja_calendar',
          sub_menu_url: '/pooja-calendar',
          sub_menu_class_icon: null,
          order: 2,
          is_active: 1,
        },
        {
          id: 5,
          sub_menu_name: 'View Receipts',
          sub_menu_slug: 'view_receipts',
          sub_menu_url: '/pooja-receipts',
          sub_menu_class_icon: null,
          order: 3,
          is_active: 1,
        },
        {
          id: 6,
          sub_menu_name: 'Donation',
          sub_menu_slug: 'donation',
          sub_menu_url: '/donation',
          sub_menu_class_icon: null,
          order: 4,
          is_active: 1,
        },
        {
          id: 7,
          sub_menu_name: 'Prasad',
          sub_menu_slug: 'prasad',
          sub_menu_url: '/prasad',
          sub_menu_class_icon: null,
          order: 5,
          is_active: 1,
        },
      ],
    },
  ],
};

export const DEBOUNCE_MS = {
  SEARCH: 400,
};
