import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const faqs = [
  {
    question: "हे विशेष ऑनलाइन प्रशिक्षण कोणासाठी आहे?",
    answer:
      "शेतकरी, नवीन FPO स्थापन करू इच्छिणारे उद्योजक, विद्यमान FPO चे संचालक, पदाधिकारी, CEO, सदस्य तसेच कृषी उद्योजकांसाठी हे प्रशिक्षण उपयुक्त आहे.",
  },
  {
    question: "हा कार्यक्रम ऑनलाइन आहे की ऑफलाइन?",
    answer:
      "MAHAFPO कॉनक्लेव हा ऑनलाइन प्रशिक्षण कार्यक्रम आहे. तुम्ही घरबसल्या मोबाईल, लॅपटॉप किंवा कॉम्प्युटरच्या माध्यमातून सहभागी होऊ शकता.",
  },
  {
    question: "या प्रशिक्षणात नेमकं काय शिकायला मिळेल?",
    answer:
      "सरकारी योजना व सबसिडी, कर्ज प्रकरणे, प्रोजेक्ट रिपोर्ट, बिझनेस प्लॅन, मार्केट लिंकेज, केंद्र सरकारी योजना – SFAC व 10,000 FPO, नाफेड खरेदी योजना तसेच कांदा, सोयाबीन, तूर, हरभरा आणि उडीद खरेदी केंद्रांबाबत मार्गदर्शन मिळेल.",
  },
  {
    question: "नवीन FPO सुरू करायचा असेल तरी हे प्रशिक्षण उपयोगी आहे का?",
    answer:
      "होय. नवीन FPO सुरू करण्याचा विचार करणाऱ्या शेतकऱ्यांना सरकारी योजना, आर्थिक जोडणी, व्यवसाय नियोजन आणि बाजारपेठेच्या संधी समजून घेण्यासाठी हे प्रशिक्षण उपयुक्त आहे.",
  },
  {
    question: "आधीपासून FPO सुरू असेल तर या प्रशिक्षणाचा फायदा होईल का?",
    answer:
      "होय. विद्यमान FPO चा व्यवसाय वाढवणे, मार्केट लिंकेज, कर्ज प्रकरणे, सरकारी योजनांचा लाभ आणि शेतमाल खरेदी-विक्रीच्या संधी समजून घेण्यासाठी हे प्रशिक्षण उपयुक्त ठरेल.",
  },
  {
    question: "ऑनलाइन प्रशिक्षणाची तारीख आणि वेळ काय आहे?",
    answer:
      "हे विशेष ऑनलाइन प्रशिक्षण १२ डिसेंबर २०२६ रोजी सकाळी ११ ते सायंकाळी ५.३० या वेळेत आयोजित करण्यात आले आहे. डॉ. संजय पांढरे यांचे मार्गदर्शन लाभणार आहे.",
  },
  {
    question: "ऑनलाइन प्रशिक्षणाची प्रवेश फी किती आहे?",
    answer:
      "या विशेष ऑनलाइन प्रशिक्षणाची प्रवेश फी फक्त ₹99 प्रति व्यक्ती आहे.",
  },
  {
    question: "ऑनलाइन प्रशिक्षणात सहभागी होण्यासाठी नोंदणी कशी करावी?",
    answer:
      "वेबसाइटवरील ऑनलाइन नोंदणी बटणावर क्लिक करा आणि Razorpay द्वारे ₹99 प्रवेश फी भरा. ऑनलाइन प्रशिक्षणात सहभागी होण्यासंबंधी अधिक माहितीसाठी MAHAFPO Federation शी संपर्क साधा.",
  },
];

const FAQWorkshopDetails = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-[#FFF9F2] py-9 sm:py-1 lg:py-10">
      {/* BACKGROUND EFFECT */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-200px] h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#F4D058]/5 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-7">
        {/* ================= HEADING ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-9 text-center sm:mb-11"
        >
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D95B25] sm:text-[12px]">
            HAVE QUESTIONS?
          </p>

          <h2 className="text-[28px] font-bold leading-tight tracking-[-0.025em] text-[#181511] sm:text-[35px] lg:text-[39px]">
            वारंवार विचारले जाणारे{" "}
            <span className="text-[#E86125]">
              प्रश्न
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-[580px] text-[13px] leading-6 text-[#746B62] sm:text-[14px]">
            MAHAFPO कॉनक्लेव – विशेष ऑनलाइन प्रशिक्षणाबद्दल
            तुमच्या महत्त्वाच्या प्रश्नांची उत्तरे
          </p>
        </motion.div>

        {/* ================= FAQ LIST ================= */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
                className={`
                  overflow-hidden
                  rounded-[17px]
                  border
                  bg-white
                  transition-all
                  duration-300
                  ${
                    isOpen
                      ? "border-[#E86125]/35 shadow-[0_12px_30px_rgba(80,50,25,0.08)]"
                      : "border-[#E8DED4] shadow-[0_7px_20px_rgba(80,50,25,0.04)]"
                  }
                `}
              >
                {/* QUESTION */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="
                    group
                    flex
                    w-full
                    cursor-pointer
                    items-center
                    justify-between
                    gap-5
                    px-5
                    py-5
                    text-left
                    sm:px-7
                    sm:py-6
                  "
                >
                  <span
                    className={`
                      text-[15px]
                      font-semibold
                      leading-6
                      transition-colors
                      duration-300
                      sm:text-[16px]
                      ${
                        isOpen
                          ? "text-[#E86125]"
                          : "text-[#201C18] group-hover:text-[#E86125]"
                      }
                    `}
                  >
                    {faq.question}
                  </span>

                  {/* PLUS ICON */}
                  <motion.span
                    animate={{
                      rotate: isOpen ? 45 : 0,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className={`
                      flex
                      h-[32px]
                      w-[32px]
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      text-[22px]
                      font-medium
                      transition-colors
                      duration-300
                      ${
                        isOpen
                          ? "bg-[#E86125] text-white"
                          : "bg-[#FFF0E5] text-[#E86125]"
                      }
                    `}
                  >
                    +
                  </motion.span>
                </button>

                {/* ANSWER */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        height: {
                          duration: 0.3,
                          ease: "easeInOut",
                        },
                        opacity: {
                          duration: 0.2,
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 sm:px-7 sm:pb-6">
                        {/* DIVIDER */}
                        <div className="mb-4 h-px w-full bg-[#EFE6DD]" />

                        <motion.p
                          initial={{ y: -5 }}
                          animate={{ y: 0 }}
                          className="
                            max-w-[930px]
                            text-[14px]
                            font-normal
                            leading-[1.75]
                            text-[#655E57]
                            sm:text-[15px]
                          "
                        >
                          {faq.answer}
                        </motion.p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* ================= BOTTOM NOTE ================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="mt-7 text-center"
        >
          <p className="text-[12px] text-[#857B71] sm:text-[13px]">
            आणखी काही प्रश्न आहेत? अधिक माहितीसाठी संपर्क साधा.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[14px] font-semibold text-[#E86125]">
            <a
              href="tel:+917020856126"
              className="transition-colors hover:text-[#B94716]"
            >
              7020856126
            </a>

            <span className="text-[#C9B6A5]">|</span>

            <a
              href="tel:+918956791701"
              className="transition-colors hover:text-[#B94716]"
            >
              8956791701
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQWorkshopDetails;