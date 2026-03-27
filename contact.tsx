import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, AlertCircle, Loader2, Mail, User, MessageSquare, Phone } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [nextUrl, setNextUrl] = useState("");

  useEffect(() => {
    // Generate the correct absolute URL for the thank you page redirection
    if (typeof window !== "undefined") {
      setNextUrl(`${window.location.origin}/thankyou`);
    }
  }, []);

  const validate = () => {
    let valid = true;
    const newErrors = { name: "", email: "", message: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required";
      valid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      valid = false;
    } else if (!/^\+?[\d\s\-().]{7,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
      valid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!validate()) {
      e.preventDefault();
      return;
    }
    
    // If valid, allow natural form submission to FormSubmit.co
    // We set loading state so the UI reflects the action
    setIsSubmitting(true);
  };

  return (
    <div dir="rtl" className="min-h-screen w-full flex items-center justify-center bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-50 via-slate-50 to-purple-50 p-4 sm:p-6 lg:p-8">
      
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            className="w-16 h-16 bg-white shadow-xl shadow-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-slate-100"
          >
            <Mail className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 font-display">
            ما تريده من المتجر
          </h1>
          <p className="text-slate-500 text-sm md:text-base">
            أخبرنا بما تبحث عنه وسنتواصل معك في أقرب وقت ممكن.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 sm:p-8 shadow-xl shadow-slate-200/50 border border-white">
          <form 
            action="https://formsubmit.co/aljathlanin@gmail.com" 
            method="POST" 
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
          >
            {/* FormSubmit Configuration Fields */}
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value={nextUrl} />
            <input type="hidden" name="_subject" value="طلب جديد من المتجر" />
            <input type="hidden" name="_template" value="table" />

            <div className="space-y-1.5">
              <label htmlFor="name" className="text-sm font-semibold text-slate-700 mr-1 flex items-center gap-2">
                <User className="w-4 h-4 text-slate-400" /> الاسم الكامل
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-4 py-3.5 rounded-xl bg-slate-50/50 text-slate-900 placeholder:text-slate-400 border outline-none transition-all duration-300
                  ${errors.name
                    ? "border-destructive/50 focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                    : "border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                placeholder="مثال: محمد أحمد"
              />
              {errors.name && (
                <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-destructive flex items-center gap-1.5 mt-1 mr-1">
                  <AlertCircle className="w-3.5 h-3.5" /> الاسم الكامل مطلوب
                </motion.p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-sm font-semibold text-slate-700 mr-1 flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" /> رقم الهاتف
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={`w-full px-4 py-3.5 rounded-xl bg-slate-50/50 text-slate-900 placeholder:text-slate-400 border outline-none transition-all duration-300
                  ${errors.phone
                    ? "border-destructive/50 focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                    : "border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                placeholder="+966 5X XXX XXXX"
              />
              {errors.phone && (
                <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-destructive flex items-center gap-1.5 mt-1 mr-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.phone === "Phone number is required" ? "رقم الهاتف مطلوب" : "يرجى إدخال رقم هاتف صحيح"}
                </motion.p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-sm font-semibold text-slate-700 mr-1 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-slate-400" /> ما تريده
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`w-full px-4 py-3.5 rounded-xl bg-slate-50/50 text-slate-900 placeholder:text-slate-400 border outline-none transition-all duration-300 resize-none
                  ${errors.message
                    ? "border-destructive/50 focus:border-destructive focus:ring-4 focus:ring-destructive/10"
                    : "border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                placeholder="أخبرنا بما تريده من المتجر..."
              />
              {errors.message && (
                <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-destructive flex items-center gap-1.5 mt-1 mr-1">
                  <AlertCircle className="w-3.5 h-3.5" /> هذا الحقل مطلوب
                </motion.p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full mt-2 py-4 px-6 bg-primary text-primary-foreground font-semibold rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 text-base
                ${isSubmitting ? "opacity-80 pointer-events-none transform-none shadow-none" : ""}
              `}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  جارٍ الإرسال...
                </>
              ) : (
                <>
                  إرسال الطلب
                  <Send className="w-5 h-5 mr-1" />
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
