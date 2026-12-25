import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface InquiryRecord {
  id: string;
  studentName: string;
  parentName: string;
  phone: string;
  grade: string;
  stream: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'pis_zundal_inquiries_v1';

const GRADES = [
  'Nursery',
  'LKG',
  'UKG',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class X',
  'Class XI',
];

const STREAMS = ['Science', 'Commerce', 'Humanities'];

export function AdmissionsSection() {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState('Class XI');
  const [stream, setStream] = useState('Science');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [latestInquiry, setLatestInquiry] = useState<InquiryRecord | null>(null);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as InquiryRecord[];
        setSavedCount(Array.isArray(parsed) ? parsed.length : 0);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const cleanStudent = studentName.trim();
    const cleanParent = parentName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (!cleanStudent) {
      setError('Please enter the student name.');
      return;
    }
    if (!cleanParent) {
      setError('Please enter the parent or guardian name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const record: InquiryRecord = {
      id: `PIS-${Date.now().toString().slice(-6)}`,
      studentName: cleanStudent,
      parentName: cleanParent,
      phone: phone.trim(),
      grade,
      stream: grade === 'Class XI' ? stream : 'Not applicable',
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const existing = raw ? (JSON.parse(raw) as InquiryRecord[]) : [];
      const updated = [record, ...existing].slice(0, 20);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSavedCount(updated.length);
    } catch {
      // Continue cleanly even if storage is unavailable
    }

    setLatestInquiry(record);
    setStudentName('');
    setParentName('');
    setPhone('');
    setMessage('');
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact details & location */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#C2410C] mb-3">
              Admissions {SCHOOL_INFO.session} <span aria-hidden="true">·</span> Contact
            </p>
            <h2
              className="font-display font-semibold tracking-tight text-[#1F1712] leading-[1.12] mb-5"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.65rem)',
                textWrap: 'balance',
              }}
            >
              Visit our campus or request an admission call
            </h2>
            <p className="text-base leading-relaxed text-[#5C4D42] mb-8">
              Admissions are open for {SCHOOL_INFO.gradesOpen} ({SCHOOL_INFO.streams}).
              Limited seats available for the {SCHOOL_INFO.session} academic session.
            </p>

            <div className="divide-y divide-[#ECE4DC] border-t border-b border-[#ECE4DC]">
              <div className="py-5 flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#1F1712]">Campus Address</p>
                  <p className="text-sm text-[#5C4D42] leading-relaxed mt-1">
                    {SCHOOL_INFO.address}
                  </p>
                  <a
                    href={SCHOOL_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] hover:text-[#9A3412] mt-2 transition-colors"
                  >
                    Open directions
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#1F1712]">Admission Helpline</p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 mt-1.5">
                    <a
                      href={`tel:${SCHOOL_INFO.primaryPhoneTel}`}
                      className="text-base font-semibold text-[#C2410C] hover:text-[#9A3412] tabular-nums transition-colors"
                    >
                      {SCHOOL_INFO.primaryPhoneDisplay}
                    </a>
                    <span className="hidden sm:inline text-[#D5C9BE]" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={`tel:${SCHOOL_INFO.secondaryPhoneTel}`}
                      className="text-base font-semibold text-[#1F1712] hover:text-[#C2410C] tabular-nums transition-colors"
                    >
                      {SCHOOL_INFO.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="py-5 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#1F1712]">Office Hours</p>
                  <p className="text-sm text-[#5C4D42] mt-1">{SCHOOL_INFO.visitingHours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Validated Admission Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF7F4] border border-[#ECE4DC] rounded-2xl p-6 sm:p-9 lg:p-10">
              {latestInquiry ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#C2410C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#1F1712]">
                        Inquiry recorded
                      </h3>
                      <p className="text-sm text-[#5C4D42] mt-1">
                        Reference <span className="font-semibold tabular-nums">{latestInquiry.id}</span> · Saved on {latestInquiry.submittedAt}. Our admissions desk will assist you promptly when you call{' '}
                        <a
                          href={`tel:${SCHOOL_INFO.primaryPhoneTel}`}
                          className="font-semibold text-[#C2410C] underline underline-offset-2 tabular-nums"
                        >
                          {SCHOOL_INFO.primaryPhoneDisplay}
                        </a>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-[#ECE4DC] rounded-xl p-5 divide-y divide-[#ECE4DC] text-sm">
                    <div className="py-2.5 first:pt-0 flex justify-between gap-4">
                      <span className="text-[#5C4D42]">Student</span>
                      <span className="font-semibold text-[#1F1712]">{latestInquiry.studentName}</span>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <span className="text-[#5C4D42]">Parent / Guardian</span>
                      <span className="font-semibold text-[#1F1712]">{latestInquiry.parentName}</span>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <span className="text-[#5C4D42]">Phone</span>
                      <span className="font-semibold text-[#1F1712] tabular-nums">{latestInquiry.phone}</span>
                    </div>
                    <div className="py-2.5 last:pb-0 flex justify-between gap-4">
                      <span className="text-[#5C4D42]">Grade Applying For</span>
                      <span className="font-semibold text-[#1F1712]">
                        {latestInquiry.grade}
                        {latestInquiry.grade === 'Class XI' ? ` (${latestInquiry.stream})` : ''}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={`tel:${SCHOOL_INFO.primaryPhoneTel}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      Call {SCHOOL_INFO.primaryPhoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() => setLatestInquiry(null)}
                      className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#1F1712] bg-white border border-[#ECE4DC] hover:border-[#C2410C] rounded-lg transition-colors cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="font-display text-2xl font-semibold text-[#1F1712]">
                      Admission Inquiry Form
                    </h3>
                    {savedCount > 0 && (
                      <span className="text-xs text-[#5C4D42] tabular-nums">
                        {savedCount} saved on this device
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block text-sm font-medium text-[#1F1712] mb-1.5"
                      >
                        Student Name *
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="e.g., Aarav Patel"
                        className="w-full px-4 py-2.5 text-sm bg-white border border-[#DDD3C9] rounded-lg text-[#1F1712] placeholder:text-[#8E7F73] focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-[#C2410C]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="parent-name"
                        className="block text-sm font-medium text-[#1F1712] mb-1.5"
                      >
                        Parent / Guardian Name *
                      </label>
                      <input
                        id="parent-name"
                        type="text"
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="e.g., Rajesh Patel"
                        className="w-full px-4 py-2.5 text-sm bg-white border border-[#DDD3C9] rounded-lg text-[#1F1712] placeholder:text-[#8E7F73] focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-[#C2410C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone-number"
                        className="block text-sm font-medium text-[#1F1712] mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="phone-number"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g., 98765 43210"
                        className="w-full px-4 py-2.5 text-sm bg-white border border-[#DDD3C9] rounded-lg text-[#1F1712] placeholder:text-[#8E7F73] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-[#C2410C]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="grade-select"
                        className="block text-sm font-medium text-[#1F1712] mb-1.5"
                      >
                        Applying for Grade
                      </label>
                      <select
                        id="grade-select"
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-white border border-[#DDD3C9] rounded-lg text-[#1F1712] focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-[#C2410C]"
                      >
                        {GRADES.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {grade === 'Class XI' && (
                    <div>
                      <p className="block text-sm font-medium text-[#1F1712] mb-2">
                        Preferred Stream
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {STREAMS.map((item) => {
                          const selected = stream === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setStream(item)}
                              className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#C2410C] border-[#C2410C] text-white'
                                  : 'bg-white border-[#DDD3C9] text-[#5C4D42] hover:border-[#C2410C] hover:text-[#1F1712]'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-medium text-[#1F1712] mb-1.5"
                    >
                      Questions or Preferred Visit Day (Optional)
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Transport availability, campus tour timing, or stream counseling..."
                      className="w-full px-4 py-2.5 text-sm bg-white border border-[#DDD3C9] rounded-lg text-[#1F1712] placeholder:text-[#8E7F73] focus:outline-none focus:ring-2 focus:ring-[#C2410C] focus:border-[#C2410C] resize-y"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-[#991B1B] bg-[#FEE2E2] border border-[#FECACA] rounded-lg px-4 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      Submit Admission Inquiry
                    </button>

                    <p className="text-xs text-[#5C4D42]">
                      Saved locally in this browser. For immediate help, call{' '}
                      <span className="font-semibold tabular-nums">
                        {SCHOOL_INFO.primaryPhoneDisplay}
                      </span>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
