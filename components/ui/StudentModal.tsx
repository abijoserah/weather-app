"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Building2, X } from "lucide-react";
import type { Student } from "@/types";
import { companyColors } from "@/data/students";

type Props = {
  student: Student | null;
  onClose: () => void;
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const cardVariants = {
  hidden: { y: 72, opacity: 0, scale: 0.92 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, damping: 22, stiffness: 280, mass: 0.8 },
  },
  exit: {
    y: 72,
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.2, ease: "easeIn" as const },
  },
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export default function StudentModal({ student, onClose }: Props) {
  return (
    <AnimatePresence>
      {student !== null && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 bg-black/55 backdrop-blur-sm z-[1000]"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          <div className="fixed inset-0 z-[1001] flex items-end justify-center md:items-center p-4 pointer-events-none">
            <motion.div
              key="card"
              className="w-full max-w-sm pointer-events-auto"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
                {/* Company accent bar */}
                <div
                  className="h-1"
                  style={{
                    background: `linear-gradient(90deg, ${companyColors[student.company] ?? "#888"}, ${companyColors[student.company] ?? "#888"}80)`,
                  }}
                />

                <div className="p-6">
                  {/* Close */}
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 size-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
                    aria-label="Fermer"
                  >
                    <X className="size-4" />
                  </button>

                  {/* Avatar + name */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="relative">
                      <Avatar className="size-16">
                        <AvatarImage
                          src={student.image}
                          alt={student.name}
                        />
                        <AvatarFallback className="text-sm font-semibold">
                          {getInitials(student.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span
                        className="absolute -bottom-0.5 -right-0.5 size-4 rounded-full border-2 border-card"
                        style={{
                          backgroundColor:
                            companyColors[student.company] ?? "#888",
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2 className="text-base font-semibold text-foreground truncate">
                        {student.name}
                      </h2>
                      <Badge
                        variant="outline"
                        className="mt-1.5 text-xs font-medium"
                        style={{
                          backgroundColor: `${companyColors[student.company] ?? "#888"}18`,
                          borderColor: `${companyColors[student.company] ?? "#888"}40`,
                          color: companyColors[student.company] ?? "#888",
                        }}
                      >
                        {student.company}
                      </Badge>
                    </div>
                  </div>

                  <Separator className="mb-4" />

                  {/* Details */}
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <Building2 className="size-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">
                          Entreprise
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {student.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <MapPin className="size-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">
                          Ville
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {student.city}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
