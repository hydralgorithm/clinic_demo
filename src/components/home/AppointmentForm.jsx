import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';

const sendAppointmentEmail = async (appointmentData) => {
  const serviceLabels = {
    general_checkup: "General Check-up",
    teeth_cleaning: "Teeth Cleaning",
    cavity_filling: "Cavity Filling",
    orthodontics: "Orthodontics / Braces",
    dental_sealants: "Dental Sealants",
    fluoride_treatment: "Fluoride Treatment",
    tooth_extraction: "Tooth Extraction",
    emergency_care: "Emergency Care",
    other: "Other"
  };

  const timeLabels = {
    morning: "Morning (9 AM - 12 PM)",
    afternoon: "Afternoon (12 PM - 4 PM)",
    evening: "Evening (4 PM - 7 PM)"
  };

  const emailBody = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #0d9488, #06b6d4); padding: 20px; border-radius: 12px 12px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 24px;">New Appointment Request</h1>
    <p style="color: rgba(255,255,255,0.9); margin: 5px 0 0 0;">Klips N Kids Dental Clinic</p>
  </div>
  
  <div style="background: #f8fafc; padding: 25px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
    <h2 style="color: #334155; font-size: 18px; margin-top: 0; border-bottom: 2px solid #0d9488; padding-bottom: 10px;">Patient Details</h2>
    
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; color: #64748b; width: 140px;">Patient Name:</td>
        <td style="padding: 8px 0; color: #1e293b; font-weight: 600;">${appointmentData.patient_name}</td>
      </tr>
      ${appointmentData.parent_name ? `<tr>
        <td style="padding: 8px 0; color: #64748b;">Parent/Guardian:</td>
        <td style="padding: 8px 0; color: #1e293b;">${appointmentData.parent_name}</td>
      </tr>` : ''}
      ${appointmentData.patient_age ? `<tr>
        <td style="padding: 8px 0; color: #64748b;">Patient Age:</td>
        <td style="padding: 8px 0; color: #1e293b;">${appointmentData.patient_age} years</td>
      </tr>` : ''}
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Phone:</td>
        <td style="padding: 8px 0; color: #1e293b;">${appointmentData.phone}</td>
      </tr>
      ${appointmentData.email ? `<tr>
        <td style="padding: 8px 0; color: #64748b;">Email:</td>
        <td style="padding: 8px 0; color: #1e293b;">${appointmentData.email}</td>
      </tr>` : ''}
    </table>

    <h2 style="color: #334155; font-size: 18px; margin-top: 25px; border-bottom: 2px solid #0d9488; padding-bottom: 10px;">Appointment Details</h2>
    
    <table style="width: 100%; border-collapse: collapse;">
      <tr>
        <td style="padding: 8px 0; color: #64748b; width: 140px;">Service:</td>
        <td style="padding: 8px 0; color: #1e293b; font-weight: 600;">${serviceLabels[appointmentData.service] || appointmentData.service}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #64748b;">Preferred Date:</td>
        <td style="padding: 8px 0; color: #1e293b;">${new Date(appointmentData.preferred_date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
      </tr>
      ${appointmentData.preferred_time ? `<tr>
        <td style="padding: 8px 0; color: #64748b;">Preferred Time:</td>
        <td style="padding: 8px 0; color: #1e293b;">${timeLabels[appointmentData.preferred_time] || appointmentData.preferred_time}</td>
      </tr>` : ''}
    </table>

    ${appointmentData.notes ? `
    <h2 style="color: #334155; font-size: 18px; margin-top: 25px; border-bottom: 2px solid #0d9488; padding-bottom: 10px;">Additional Notes</h2>
    <p style="color: #475569; background: white; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0; margin: 0;">${appointmentData.notes}</p>
    ` : ''}

    <div style="margin-top: 25px; padding: 15px; background: #ecfdf5; border-radius: 8px; border-left: 4px solid #10b981;">
      <p style="margin: 0; color: #065f46; font-size: 14px;">
        <strong>Action Required:</strong> Please contact the patient to confirm the appointment.
      </p>
    </div>
  </div>
</div>
  `;

  await base44.integrations.Core.SendEmail({
    to: "studiousdragon4@gmail.com",
    subject: `New Appointment Request - ${appointmentData.patient_name}`,
    body: emailBody
  });
};

const services = [
  { value: "general_checkup", label: "General Check-up" },
  { value: "teeth_cleaning", label: "Teeth Cleaning" },
  { value: "cavity_filling", label: "Cavity Filling" },
  { value: "orthodontics", label: "Orthodontics / Braces" },
  { value: "dental_sealants", label: "Dental Sealants" },
  { value: "fluoride_treatment", label: "Fluoride Treatment" },
  { value: "tooth_extraction", label: "Tooth Extraction" },
  { value: "emergency_care", label: "Emergency Care" },
  { value: "other", label: "Other" }
];

const timeSlots = [
  { value: "morning", label: "Morning (9 AM - 12 PM)" },
  { value: "afternoon", label: "Afternoon (12 PM - 4 PM)" },
  { value: "evening", label: "Evening (4 PM - 7 PM)" }
];

export default function AppointmentForm({ id }) {
  const [formData, setFormData] = useState({
    patient_name: '',
    parent_name: '',
    email: '',
    phone: '',
    patient_age: '',
    service: '',
    preferred_date: '',
    preferred_time: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const appointmentData = {
      ...formData,
      patient_age: formData.patient_age ? parseInt(formData.patient_age) : null,
      status: 'pending'
    };
    
    await base44.entities.Appointment.create(appointmentData);
    await sendAppointmentEmail(appointmentData);
    setIsSuccess(true);
    toast.success('Appointment request submitted successfully!');
    setIsSubmitting(false);
  };

  if (isSuccess) {
    return (
      <section id={id} className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto bg-white rounded-3xl p-12 text-center shadow-xl"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-3">Appointment Requested!</h3>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-6">
              Thank you for choosing Klips N Kids Dental Clinic. Our team will contact you shortly to confirm your appointment.
            </p>
            <Button 
              onClick={() => {
                setIsSuccess(false);
                setFormData({
                  patient_name: '',
                  parent_name: '',
                  email: '',
                  phone: '',
                  patient_age: '',
                  service: '',
                  preferred_date: '',
                  preferred_time: '',
                  notes: ''
                });
              }}
              className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-base sm:text-lg h-12 sm:h-14"
            >
              Book Another Appointment
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-teal-600 font-semibold text-sm sm:text-base uppercase tracking-wider">Book Now</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 mt-3 mb-4">
            Schedule an Appointment
          </h2>
          <p className="text-slate-600 text-base sm:text-lg md:text-xl leading-relaxed">
            Fill out the form below and we'll get back to you within 24 hours to confirm your appointment.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-xl shadow-slate-200/50">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Patient Name */}
              <div className="space-y-2">
                <Label htmlFor="patient_name" className="text-slate-700 text-sm sm:text-base flex items-center gap-2">
                  <User className="w-4 h-4 text-teal-600" />
                  Patient's Name *
                </Label>
                <Input
                  id="patient_name"
                  value={formData.patient_name}
                  onChange={(e) => handleChange('patient_name', e.target.value)}
                  placeholder="Child's full name"
                  required
                  className="h-12 sm:h-14 text-base rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
              
              {/* Parent Name */}
              <div className="space-y-2">
                <Label htmlFor="parent_name" className="text-slate-700 text-sm sm:text-base flex items-center gap-2">
                  <User className="w-4 h-4 text-teal-600" />
                  Parent/Guardian Name
                </Label>
                <Input
                  id="parent_name"
                  value={formData.parent_name}
                  onChange={(e) => handleChange('parent_name', e.target.value)}
                  placeholder="Your name"
                  className="h-12 sm:h-14 text-base rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
              
              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-slate-700 text-sm sm:text-base flex items-center gap-2">
                  <Phone className="w-4 h-4 text-teal-600" />
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                  className="h-12 sm:h-14 text-base rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
              
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700 text-sm sm:text-base flex items-center gap-2">
                  <Mail className="w-4 h-4 text-teal-600" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="your@email.com"
                  className="h-12 sm:h-14 text-base rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
              
              {/* Age */}
              <div className="space-y-2">
                <Label htmlFor="patient_age" className="text-slate-700 text-sm sm:text-base">
                  Patient's Age
                </Label>
                <Input
                  id="patient_age"
                  type="number"
                  min="0"
                  max="18"
                  value={formData.patient_age}
                  onChange={(e) => handleChange('patient_age', e.target.value)}
                  placeholder="Age in years"
                  className="h-12 sm:h-14 text-base rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
              
              {/* Service */}
              <div className="space-y-2">
                <Label htmlFor="service" className="text-slate-700 text-sm sm:text-base flex items-center gap-2">
                  <FileText className="w-4 h-4 text-teal-600" />
                  Service Required *
                </Label>
                <Select value={formData.service} onValueChange={(value) => handleChange('service', value)} required>
                  <SelectTrigger className="h-12 sm:h-14 text-base rounded-xl border-slate-200">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map(service => (
                      <SelectItem key={service.value} value={service.value}>
                        {service.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {/* Date */}
              <div className="space-y-2">
                <Label htmlFor="preferred_date" className="text-slate-700 text-sm sm:text-base flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-teal-600" />
                  Preferred Date *
                </Label>
                <Input
                  id="preferred_date"
                  type="date"
                  value={formData.preferred_date}
                  onChange={(e) => handleChange('preferred_date', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  className="h-12 sm:h-14 text-base rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
              
              {/* Time */}
              <div className="space-y-2">
                <Label htmlFor="preferred_time" className="text-slate-700 text-sm sm:text-base flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal-600" />
                  Preferred Time
                </Label>
                <Select value={formData.preferred_time} onValueChange={(value) => handleChange('preferred_time', value)}>
                  <SelectTrigger className="h-12 sm:h-14 text-base rounded-xl border-slate-200">
                    <SelectValue placeholder="Select time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map(slot => (
                      <SelectItem key={slot.value} value={slot.value}>
                        {slot.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {/* Notes */}
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="notes" className="text-slate-700 text-sm sm:text-base">
                  Additional Notes or Concerns
                </Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                  placeholder="Any specific concerns or information we should know..."
                  rows={4}
                  className="text-base rounded-xl border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
            </div>
            
            <Button 
              type="submit" 
              size="lg"
              disabled={isSubmitting}
              className="w-full mt-8 h-12 sm:h-14 text-base sm:text-lg rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-lg shadow-teal-200"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Request Appointment'
              )}
            </Button>
            
            <p className="text-center text-sm sm:text-base text-slate-500 mt-4">
              By submitting this form, you agree to our terms of service and privacy policy.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}