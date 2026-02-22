"use client";

import { useState } from "react";
import {
  User,
  Phone,
  Mail,
  Briefcase,
  Send,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const FormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
     <div className="relative bg-card rounded-2xl p-6 lg:p-6 shadow-2xl border border-border/50">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2">
                  {/* Name Field */}
                  <div className="relative group">
                    {/* <label className="text-xs font-medium text-muted-foreground mb-2 block">
                      Full Name
                    </label> */}
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full pl-[52px] pr-4 py-3 rounded-xl bg-secondary/80 border border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm text-foreground placeholder:text-muted-foreground"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone Field */}
                  <div className="relative group">
                    {/* <label className="text-xs font-medium text-muted-foreground mb-2 block">
                      Phone Number
                    </label> */}
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full pl-[52px] pr-4 py-3 rounded-xl bg-secondary/80 border border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm text-foreground placeholder:text-muted-foreground"
                        required
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="relative group">
                    {/* <label className="text-xs font-medium text-muted-foreground mb-2 block">
                      Email Address
                    </label> */}
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full pl-[52px] pr-4 py-3 rounded-xl bg-secondary/80 border border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none text-sm text-foreground placeholder:text-muted-foreground"
                        required
                      />
                    </div>
                  </div>

                  {/* Service Select */}
                  <div className="relative group">
                    {/* <label className="text-xs font-medium text-muted-foreground mb-2 block">
                      Select Service
                    </label> */}
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center z-10">
                        <Briefcase className="w-4 h-4 text-primary" />
                      </div>
                      <Select
                        value={formData.service}
                        onValueChange={(value) =>
                          setFormData({ ...formData, service: value })
                        }>
                        <SelectTrigger className="w-full pl-[52px] pr-4 py-3 h-auto rounded-xl bg-secondary/80 border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm">
                          <SelectValue placeholder="Choose..." />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border">
                          <SelectItem value="seo">SEO Optimization</SelectItem>
                          <SelectItem value="social">
                            Social Media Marketing
                          </SelectItem>
                          <SelectItem value="ppc">PPC Advertising</SelectItem>
                          <SelectItem value="web">Web Development</SelectItem>
                          <SelectItem value="content">
                            Content Marketing
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="relative">
                    <motion.button
                      type="submit"
                      whileHover={{
                        scale: 1.02,
                        boxShadow:
                          "0 10px 30px -10px hsl(var(--primary) / 0.5)",
                      }}
                      whileTap={{ scale: 0.98 }}
                      className="relative w-full group overflow-hidden rounded-xl gradient-bg h-[50px]">
                      {/* <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" /> */}
                      <div className="relative flex justify-center gap-2 text-primary-foreground font-semibold text-sm">
                        <Send className="w-4 h-4" />
                        Get Free Quote
                      </div>
                    </motion.button>
                  </div>
                </div>
              </form>
            </div>
  )
}

export default FormSection
