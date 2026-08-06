// Paste your Supabase project credentials here.
// Project Settings -> API -> Project URL and anon public key.
window.LC_SUPABASE_CONFIG = {
  url: 'https://sdzolwakjxwmfprfjtiz.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkem9sd2Franh3bWZwcmZqdGl6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxNTU3NzcsImV4cCI6MjA5NzczMTc3N30.d5Ipzz93eQc1tMDRmcS_EcWIjxr6JlpcreWuPTY2Rb8'
};

window.LocalConnectDB = (() => {
  const config = window.LC_SUPABASE_CONFIG || {};
  const ready = Boolean(config.url && config.anonKey && window.supabase);
  const client = ready ? window.supabase.createClient(config.url, config.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage: window.localStorage
    }
  }) : null;

  const getJSON = (key, fallback) => JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  const setJSON = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const normalizeRole = role => {
    const value = String(role || 'customer').toLowerCase();
    if (value.includes('admin')) return 'admin';
    if (value.includes('provider')) return 'provider';
    return 'customer';
  };

  async function getUser() {
    if (!ready) {
      const user = getJSON('lc_user', { name: 'Guest', role: 'customer' });
      return { ...user, role: normalizeRole(user.role) };
    }
    const { data: sessionData } = await client.auth.getSession();
    const user = sessionData.session?.user;
    if (!user) {
      const savedUser = getJSON('lc_user', { name: 'Guest', role: 'customer' });
      return { ...savedUser, role: normalizeRole(savedUser.role) };
    }
    const { data: profile } = await client
      .from('profiles')
      .select('full_name, role')
      .eq('id', user.id)
      .maybeSingle();
    const result = {
      id: user.id,
      name: profile?.full_name || user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',
      email: user.email,
      role: normalizeRole(profile?.role)
    };
    setJSON('lc_user', result);
    return result;
  }

  async function signIn(email, password) {
    if (!ready) {
      const user = { name: email.split('@')[0] || 'Demo User', email, role: 'customer' };
      setJSON('lc_user', user);
      return user;
    }
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return getUser(data.user);
  }

  async function resetPassword(email) {
    if (!ready) return;
    const redirectTo = `${window.location.origin}${window.location.pathname.replace(/login\.html$/, 'login.html?mode=reset-password')}`;
    const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) throw error;
  }

  async function updatePassword(password) {
    if (!ready) return;
    const { data: sessionData } = await client.auth.getSession();
    if (!sessionData.session) {
      throw new Error('Open the reset link from your email before setting a new password.');
    }
    const { error } = await client.auth.updateUser({ password });
    if (error) throw error;
  }

  async function signUp({ firstName, lastName, email, password, role }) {
    const fullName = `${firstName} ${lastName}`.trim();
    const safeRole = normalizeRole(role) === 'provider' ? 'provider' : 'customer';
    if (!ready) {
      const user = { name: fullName, email, role: safeRole };
      setJSON('lc_user', user);
      if (safeRole === 'provider') {
        setJSON('lc_provider_profile', {
          businessName: fullName,
          category: 'Cleaning',
          location: '',
          serviceMode: 'In person',
          hourlyRate: 0,
          services: '',
          bio: '',
          availabilityDays: 'Mon,Tue,Wed,Thu,Fri',
          availabilityTimes: '9:00 AM,11:00 AM,2:00 PM,4:00 PM,6:00 PM',
          blockedDates: '',
          listingStatus: 'Draft'
        });
      }
      return user;
    }
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName, role: safeRole } }
    });
    if (error) throw error;
    setJSON('lc_user', { id: data.user?.id, name: fullName, email, role: safeRole });
    if (data.session && data.user) {
      await client.from('profiles').upsert({
        id: data.user.id,
        full_name: fullName,
        role: safeRole
      });
      if (safeRole === 'provider') {
        await client.from('provider_profiles').upsert({
          user_id: data.user.id,
          business_name: fullName
        });
      }
    }
    return { id: data.user?.id, name: fullName, email, role: safeRole };
  }

  async function signOut() {
    if (ready) await client.auth.signOut();
    localStorage.removeItem('lc_user');
    localStorage.removeItem('lc_selected_provider');
    localStorage.removeItem('lc_selected_service');
    localStorage.removeItem('lc_selected_date');
    localStorage.removeItem('lc_selected_time');
    localStorage.removeItem('lc_selected_format');
  }

  async function createBooking(booking) {
    if (!ready) {
      const bookings = getJSON('lc_bookings', []);
      bookings.unshift(booking);
      setJSON('lc_bookings', bookings);
      const providerBookings = getJSON('lc_provider_bookings', []);
      providerBookings.unshift(booking);
      setJSON('lc_provider_bookings', providerBookings);
      setJSON('lc_user', { name: booking.customerName, email: booking.email, role: 'customer' });
      return booking;
    }
    const user = await getUser();
    if (!user.id) throw new Error('Please sign in before booking a service.');
    if (normalizeRole(user.role) !== 'customer') throw new Error(`Please use a customer account to book services. Current role: ${user.role || 'unknown'}.`);
    const row = {
      user_id: user.id,
      provider_id: booking.providerId,
      provider_name: booking.providerName,
      service_name: booking.serviceName,
      session_format: booking.sessionFormat || null,
      price: booking.price,
      booking_date: booking.date,
      booking_time: booking.time,
      customer_name: booking.customerName,
      email: booking.email,
      address: booking.address,
      notes: booking.notes,
      status: booking.status,
      payment_method: booking.paymentMethod || 'Pay after service',
      payment_status: booking.paymentStatus || 'Unpaid'
    };
    const { data, error } = await client.from('bookings').insert(row).select().single();
    if (error) throw error;
    return fromBookingRow(data);
  }

  async function listBookings() {
    if (!ready) return getJSON('lc_bookings', []);
    const { data, error } = await client
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data.map(fromBookingRow);
  }

  async function listProviderBookings() {
    if (!ready) return getJSON('lc_provider_bookings', []);
    const user = await getUser();
    if (!user.id) return [];
    const { data, error } = await client
      .from('bookings')
      .select('*')
      .eq('provider_id', `provider-${user.id}`)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data.map(fromBookingRow);
  }

  async function updateBookingStatus(bookingId, status) {
    const allowed = ['Request sent', 'Accepted', 'Declined', 'Completed', 'Cancelled'];
    if (!allowed.includes(status)) throw new Error('Unsupported booking status.');
    if (!ready) {
      let updatedBooking = null;
      const updateList = key => {
        const bookings = getJSON(key, []);
        const updated = bookings.map(booking => {
          if (String(booking.id) !== String(bookingId)) return booking;
          updatedBooking = { ...booking, status };
          return updatedBooking;
        });
        setJSON(key, updated);
      };
      updateList('lc_bookings');
      updateList('lc_provider_bookings');
      if (updatedBooking) {
        if (['Accepted', 'Declined', 'Completed'].includes(status)) {
          pushLocalNotification('booking_status', `Booking ${status}`, `${updatedBooking.serviceName} with ${updatedBooking.providerName} is now ${status}.`, bookingId);
        } else if (status === 'Cancelled') {
          pushLocalNotification('booking_status', 'Booking cancelled', `${updatedBooking.customerName} cancelled ${updatedBooking.serviceName}.`, bookingId);
        }
      }
      return { id: bookingId, status };
    }
    const { data, error } = await client
      .from('bookings')
      .update({ status })
      .eq('id', bookingId)
      .select()
      .single();
    if (error) throw error;
    return fromBookingRow(data);
  }

  async function markBookingPaid(bookingId, paymentMethod = 'Manual payment') {
    if (!ready) {
      const updateList = key => {
        const bookings = getJSON(key, []);
        const updated = bookings.map(booking => String(booking.id) === String(bookingId)
          ? { ...booking, paymentMethod, paymentStatus: 'Paid', paidAt: new Date().toISOString() }
          : booking);
        setJSON(key, updated);
      };
      updateList('lc_bookings');
      updateList('lc_provider_bookings');
      return { id: bookingId, paymentMethod, paymentStatus: 'Paid' };
    }
    const { data, error } = await client.rpc('mark_booking_paid', {
      p_booking_id: bookingId,
      p_payment_method: paymentMethod
    });
    if (error) throw error;
    return fromBookingRow(data);
  }

  async function saveProvider(providerId) {
    if (!ready) {
      const saved = getJSON('lc_saved_providers', []);
      if (!saved.some(item => item.providerId === providerId)) {
        saved.unshift({ providerId, notes: '', createdAt: new Date().toISOString() });
        setJSON('lc_saved_providers', saved);
      }
      return;
    }
    const user = await getUser();
    if (!user.id) throw new Error('Please sign in before saving providers.');
    const { error } = await client.from('saved_providers').upsert({
      user_id: user.id,
      provider_id: providerId
    });
    if (error) throw error;
  }

  async function removeSavedProvider(providerId) {
    if (!ready) {
      const saved = getJSON('lc_saved_providers', []).filter(item => item.providerId !== providerId);
      setJSON('lc_saved_providers', saved);
      return;
    }
    const user = await getUser();
    if (!user.id) throw new Error('Please sign in before removing saved providers.');
    const { error } = await client
      .from('saved_providers')
      .delete()
      .eq('user_id', user.id)
      .eq('provider_id', providerId);
    if (error) throw error;
  }

  async function updateSavedProviderNote(providerId, note) {
    if (!ready) {
      const saved = getJSON('lc_saved_providers', []).map(item => item.providerId === providerId ? { ...item, notes: note } : item);
      setJSON('lc_saved_providers', saved);
      return;
    }
    const user = await getUser();
    if (!user.id) throw new Error('Please sign in before editing saved provider notes.');
    const { error } = await client
      .from('saved_providers')
      .update({ notes: note })
      .eq('user_id', user.id)
      .eq('provider_id', providerId);
    if (error) throw error;
  }

  async function listSavedProviders() {
    if (!ready) return getJSON('lc_saved_providers', []);
    const { data, error } = await client
      .from('saved_providers')
      .select('provider_id, notes, created_at')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data.map(row => ({ providerId: row.provider_id, notes: row.notes || '', createdAt: row.created_at }));
  }

  async function getProviderProfile() {
    if (!ready) return getJSON('lc_provider_profile', null);
    const user = await getUser();
    if (!user.id) return null;
    const { data, error } = await client
      .from('provider_profiles')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();
    if (error) throw error;
    return data ? fromProviderProfileRow(data) : null;
  }

  async function listPublicProviderProfiles() {
    if (!ready) {
      const profile = getJSON('lc_provider_profile', null);
      return profile?.listingStatus === 'Active'
        && isVerifiedStatus(profile?.verificationStatus)
        && isSubscriptionActive(profile?.subscriptionStatus)
        ? [profile] : [];
    }
    const { data, error } = await client
      .from('provider_profiles')
      .select('*')
      .eq('listing_status', 'Active')
      .in('verification_status', ['Verified', 'Approved'])
      .eq('subscription_status', 'active')
      .order('updated_at', { ascending: false });
    if (error) throw error;
    return data.map(fromProviderProfileRow);
  }

  async function createCheckoutSession(plan = 'quarterly') {
    if (!ready) {
      const profile = getJSON('lc_provider_profile', {});
      const days = plan === 'monthly' ? 30 : 90;
      setJSON('lc_provider_profile', {
        ...profile,
        subscriptionStatus: 'active',
        subscriptionCurrentPeriodEnd: new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString()
      });
      return { url: 'settings.html?subscription=success' };
    }
    const { data, error } = await client.functions.invoke('create-checkout-session', { body: { plan } });
    if (error) throw error;
    return data;
  }

  async function createBillingPortalSession() {
    if (!ready) {
      throw new Error('Billing portal is only available with Supabase configured.');
    }
    const { data, error } = await client.functions.invoke('create-billing-portal-session');
    if (error) throw error;
    return data;
  }

  async function listBookingMessages(bookingId) {
    if (!ready) return getJSON(`lc_booking_messages_${bookingId}`, []);
    const { data, error } = await client
      .from('booking_messages')
      .select('*')
      .eq('booking_id', bookingId)
      .order('created_at', { ascending: true });
    if (error) throw error;
    return data.map(fromMessageRow);
  }

  async function sendBookingMessage(bookingId, senderRole, body) {
    const message = {
      id: `MSG-${Date.now()}`,
      bookingId,
      senderRole,
      body,
      createdAt: new Date().toISOString()
    };
    if (!ready) {
      const messages = getJSON(`lc_booking_messages_${bookingId}`, []);
      messages.push(message);
      setJSON(`lc_booking_messages_${bookingId}`, messages);
      pushLocalNotification(
        'message',
        senderRole === 'customer' ? 'New message from customer' : 'New message from provider',
        body.slice(0, 140),
        bookingId
      );
      return message;
    }
    const { data, error } = await client
      .from('booking_messages')
      .insert({
        booking_id: bookingId,
        sender_role: senderRole,
        body
      })
      .select()
      .single();
    if (error) throw error;
    return fromMessageRow(data);
  }

  async function saveProviderProfile(profile) {
    if (!ready) {
      setJSON('lc_provider_profile', profile);
      return profile;
    }
    const user = await getUser();
    if (!user.id) throw new Error('Please sign in before saving your provider profile.');
    const row = {
      user_id: user.id,
      business_name: profile.businessName,
      category: profile.category,
      location: profile.location,
      service_mode: profile.serviceMode,
      hourly_rate: Number(profile.hourlyRate || 0),
      services: profile.services,
      bio: profile.bio,
      availability_days: profile.availabilityDays || 'Mon,Tue,Wed,Thu,Fri',
      availability_times: profile.availabilityTimes || '9:00 AM,11:00 AM,2:00 PM,4:00 PM,6:00 PM',
      blocked_dates: profile.blockedDates || '',
      listing_status: profile.listingStatus || 'Draft',
      verification_status: profile.verificationStatus || 'Not verified',
      updated_at: new Date().toISOString()
    };
    const { data, error } = await client
      .from('provider_profiles')
      .upsert(row)
      .select()
      .single();
    if (error) throw error;
    return fromProviderProfileRow(data);
  }

  async function getProviderVerification() {
    if (!ready) return getJSON('lc_provider_verification', null);
    const user = await getUser();
    if (!user.id) return null;
    const { data, error } = await client
      .from('provider_verifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) throw error;
    return data ? fromVerificationRow(data) : null;
  }

  async function submitProviderVerification(verification) {
    if (!ready) {
      const saved = { ...verification, status: 'Pending', updatedAt: new Date().toISOString() };
      setJSON('lc_provider_verification', saved);
      const profile = getJSON('lc_provider_profile', {});
      setJSON('lc_provider_profile', { ...profile, verificationStatus: 'Not verified' });
      return saved;
    }
    const user = await getUser();
    if (!user.id) throw new Error('Please sign in before submitting verification.');
    const row = {
      user_id: user.id,
      legal_name: verification.legalName,
      phone: verification.phone,
      id_type: verification.idType,
      id_reference: verification.idReference,
      proof_link: verification.proofLink,
      experience: verification.experience,
      status: 'Pending',
      updated_at: new Date().toISOString()
    };
    const { data, error } = await client
      .from('provider_verifications')
      .insert(row)
      .select()
      .single();
    if (error) throw error;
    await client
      .from('provider_profiles')
      .update({ verification_status: 'Not verified', listing_status: 'Draft', updated_at: new Date().toISOString() })
      .eq('user_id', user.id);
    return fromVerificationRow(data);
  }

  async function listVerificationRequests() {
    if (!ready) return getJSON('lc_admin_verifications', []);
    const user = await getUser();
    if (user.role !== 'admin') throw new Error('Admin access required.');
    const { data, error } = await client
      .from('provider_verifications')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data.map(fromVerificationRow);
  }

  async function reviewProviderVerification(id, userId, status, adminNotes = '') {
    if (!ready) {
      const requests = getJSON('lc_admin_verifications', []);
      const updated = requests.map(request => request.id === id ? { ...request, status, adminNotes } : request);
      setJSON('lc_admin_verifications', updated);
      if (status === 'Approved' || status === 'Rejected') {
        pushLocalNotification('verification', `Verification ${status}`, adminNotes || `Your verification was ${status.toLowerCase()}.`);
      }
      return updated.find(request => request.id === id);
    }
    const user = await getUser();
    if (user.role !== 'admin') throw new Error('Admin access required.');
    const { data, error } = await client
      .from('provider_verifications')
      .update({
        status,
        admin_notes: adminNotes,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;

    let profilePatch = status === 'Approved'
      ? { verification_status: 'Verified' }
      : { verification_status: 'Not verified', listing_status: 'Draft' };
    if (status === 'Approved') {
      const { data: profile, error: profileReadError } = await client
        .from('provider_profiles')
        .select('business_name, location, hourly_rate')
        .eq('user_id', userId)
        .maybeSingle();
      if (profileReadError) throw profileReadError;
      if (profile?.business_name && profile?.location && Number(profile?.hourly_rate) > 0) {
        profilePatch = { ...profilePatch, listing_status: 'Active' };
      }
    }
    const { error: profileError } = await client
      .from('provider_profiles')
      .update({ ...profilePatch, updated_at: new Date().toISOString() })
      .eq('user_id', userId);
    if (profileError) throw profileError;
    return fromVerificationRow(data);
  }

  function pushLocalNotification(type, title, body, bookingId = null) {
    const notifications = getJSON('lc_notifications', []);
    notifications.unshift({
      id: `NOTE-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      title,
      body,
      bookingId,
      read: false,
      createdAt: new Date().toISOString()
    });
    setJSON('lc_notifications', notifications);
  }

  async function listNotifications() {
    if (!ready) return getJSON('lc_notifications', []);
    const { data, error } = await client
      .from('notifications')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    if (error) throw error;
    return data.map(fromNotificationRow);
  }

  async function markNotificationRead(id) {
    if (!ready) {
      const notifications = getJSON('lc_notifications', []).map(n => n.id === id ? { ...n, read: true } : n);
      setJSON('lc_notifications', notifications);
      return;
    }
    const { error } = await client.from('notifications').update({ read: true }).eq('id', id);
    if (error) throw error;
  }

  async function markAllNotificationsRead() {
    if (!ready) {
      const notifications = getJSON('lc_notifications', []).map(n => ({ ...n, read: true }));
      setJSON('lc_notifications', notifications);
      return;
    }
    const user = await getUser();
    if (!user.id) return;
    const { error } = await client
      .from('notifications')
      .update({ read: true })
      .eq('user_id', user.id)
      .eq('read', false);
    if (error) throw error;
  }

  function fromNotificationRow(row) {
    return {
      id: row.id,
      type: row.type,
      title: row.title,
      body: row.body,
      bookingId: row.booking_id || null,
      read: row.read,
      createdAt: row.created_at
    };
  }

  function fromBookingRow(row) {
    return {
      id: row.id,
      providerId: row.provider_id,
      providerName: row.provider_name,
      serviceName: row.service_name,
      sessionFormat: row.session_format || '',
      price: row.price,
      date: row.booking_date,
      time: row.booking_time,
      customerName: row.customer_name,
      email: row.email,
      address: row.address,
      notes: row.notes,
      status: row.status,
      paymentMethod: row.payment_method || 'Pay after service',
      paymentStatus: row.payment_status || 'Unpaid',
      paidAt: row.paid_at || null
    };
  }

  function fromProviderProfileRow(row) {
    return {
      userId: row.user_id,
      businessName: row.business_name,
      category: row.category,
      location: row.location,
      serviceMode: row.service_mode,
      hourlyRate: row.hourly_rate,
      services: row.services || '',
      bio: row.bio || '',
      availabilityDays: row.availability_days || 'Mon,Tue,Wed,Thu,Fri',
      availabilityTimes: row.availability_times || '9:00 AM,11:00 AM,2:00 PM,4:00 PM,6:00 PM',
      blockedDates: row.blocked_dates || '',
      listingStatus: row.listing_status || 'Draft',
      verificationStatus: row.verification_status || 'Not verified',
      subscriptionStatus: row.subscription_status || 'inactive',
      subscriptionCurrentPeriodEnd: row.subscription_current_period_end || null
    };
  }

  function isVerifiedStatus(status) {
    return status === 'Verified' || status === 'Approved';
  }

  function isSubscriptionActive(status) {
    return status === 'active';
  }

  function fromVerificationRow(row) {
    return {
      id: row.id,
      userId: row.user_id,
      legalName: row.legal_name,
      phone: row.phone,
      idType: row.id_type,
      idReference: row.id_reference,
      proofLink: row.proof_link || '',
      experience: row.experience || '',
      status: row.status || 'Pending',
      adminNotes: row.admin_notes || '',
      updatedAt: row.updated_at
    };
  }

  function fromMessageRow(row) {
    return {
      id: row.id,
      bookingId: row.booking_id,
      senderRole: row.sender_role,
      body: row.body,
      createdAt: row.created_at
    };
  }

  return {
    client,
    isSupabaseEnabled: ready,
    getUser,
    signIn,
    resetPassword,
    updatePassword,
    signUp,
    signOut,
    createBooking,
    listBookings,
    listProviderBookings,
    updateBookingStatus,
    markBookingPaid,
    saveProvider,
    removeSavedProvider,
    updateSavedProviderNote,
    listSavedProviders,
    getProviderProfile,
    saveProviderProfile,
    listPublicProviderProfiles,
    createCheckoutSession,
    createBillingPortalSession,
    getProviderVerification,
    submitProviderVerification,
    listVerificationRequests,
    reviewProviderVerification,
    listBookingMessages,
    sendBookingMessage,
    listNotifications,
    markNotificationRead,
    markAllNotificationsRead
  };
})();
