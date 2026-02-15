// Mock Base44 client for frontend-only development
export const base44 = {
  entities: {
    Appointment: {
      create: async (data) => {
        console.log('📝 Appointment created (mock):', data);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return { id: Date.now(), ...data };
      }
    }
  },
  integrations: {
    Core: {
      SendEmail: async (emailData) => {
        console.log('📧 Email sent (mock):', emailData);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 300));
        return { success: true };
      }
    }
  },
  auth: {
    me: async () => {
      return null; // No user logged in
    },
    logout: () => {
      console.log('🚪 Logout (mock)');
    },
    redirectToLogin: () => {
      console.log('🔐 Redirect to login (mock)');
    }
  },
  appLogs: {
    logUserInApp: async (pageName) => {
      console.log('📊 Page view logged (mock):', pageName);
    }
  }
};
