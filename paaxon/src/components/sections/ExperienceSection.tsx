import { motion } from "framer-motion";

export const ExperienceSection = () => {
  return (
    <section 
      className="py-20 lg:py-32 bg-section"
      style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif'
      }}
    >
      <div 
        className="max-w-[1600px] mx-auto px-8"
        style={{
          width: '100%',
          maxWidth: '1600px',
          margin: '0 auto',
          padding: '0 clamp(1rem, 4vw, 2rem)'
        }}
      >
        {/* Heading and Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            textAlign: 'center',
            marginBottom: '5rem',
            maxWidth: '900px',
            margin: '0 auto 5rem'
          }}
        >
          <h2 
            style={{
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: 600,
              color: '#1f2937',
              marginBottom: '1.5rem',
              lineHeight: '1.2',
              letterSpacing: '-0.5px',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif'
            }}
          >
            Your pathway to career success
          </h2>
          <p 
            style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.15rem)',
              color: '#6b7280',
              lineHeight: '1.8',
              fontWeight: 400,
              maxWidth: '800px',
              margin: '0 auto',
              padding: '0 1rem'
            }}
          >
            We understand the challenges students face—finding the right courses, gaining real-world experience, 
            and building a career. PaaxonAI Technologies is here to bridge that gap.
          </p>
        </motion.div>

        {/* Main Content - Split Layout */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'clamp(2rem, 5vw, 4rem)', 
          alignItems: 'center', 
          marginBottom: '4rem' 
        }}>
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 
              style={{
                fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                fontWeight: 600,
                color: '#1f2937',
                marginBottom: '1.5rem',
                lineHeight: '1.3',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif'
              }}
            >
              Learn. Grow. Succeed.
            </h3>
            <p 
              style={{
                fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
                color: '#6b7280',
                lineHeight: '1.8',
                marginBottom: '2rem'
              }}
            >
              PaaxonAI Technologies empowers students with comprehensive courses and real-world internship 
              opportunities. Build skills, gain experience, and transform your career with industry-leading programs.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div 
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#0e7c86',
                    marginTop: '0.5rem',
                    flexShrink: 0
                  }}
                />
                <div>
                  <p 
                    style={{
                      fontSize: '1rem',
                      color: '#1f2937',
                      fontWeight: 500,
                      marginBottom: '0.25rem'
                    }}
                  >
                    Expert-led courses across 500+ programs
                  </p>
                  <p 
                    style={{
                      fontSize: '0.95rem',
                      color: '#6b7280',
                      lineHeight: '1.6'
                    }}
                  >
                    Learn from industry professionals with hands-on projects and real-world applications that prepare you for your dream job
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div 
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#0e7c86',
                    marginTop: '0.5rem',
                    flexShrink: 0
                  }}
                />
                <div>
                  <p 
                    style={{
                      fontSize: '1rem',
                      color: '#1f2937',
                      fontWeight: 500,
                      marginBottom: '0.25rem'
                    }}
                  >
                    Real-world internship opportunities
                  </p>
                  <p 
                    style={{
                      fontSize: '0.95rem',
                      color: '#6b7280',
                      lineHeight: '1.6'
                    }}
                  >
                    Gain practical experience with leading companies, build your portfolio, and increase your chances of landing full-time roles
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div 
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#0e7c86',
                    marginTop: '0.5rem',
                    flexShrink: 0
                  }}
                />
                <div>
                  <p 
                    style={{
                      fontSize: '1rem',
                      color: '#1f2937',
                      fontWeight: 500,
                      marginBottom: '0.25rem'
                    }}
                  >
                    95% placement rate with career support
                  </p>
                  <p 
                    style={{
                      fontSize: '0.95rem',
                      color: '#6b7280',
                      lineHeight: '1.6'
                    }}
                  >
                    Our comprehensive placement assistance, resume building, and interview preparation help you secure your dream job
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - PaaxonAI team / second section image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-section"
            style={{
              position: 'relative',
              width: '100%',
              borderRadius: '1rem',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)'
            }}
          >
            <img
              src="/paaxonai-second-section.png"
              alt="PaaxonAI Technologies - team"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                objectFit: 'cover'
              }}
            />
          </motion.div>
        </div>

        {/* Bottom Trust Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            textAlign: 'center',
            paddingTop: '1.5rem',
            borderTop: '1px solid #e5e7eb'
          }}
        >
          <p 
            style={{
              fontSize: '1.125rem',
              fontWeight: 600,
              color: '#6b7280',
              lineHeight: '1.6',
              maxWidth: '700px',
              margin: '0 auto'
            }}
          >
            Join 50,000+ students who have transformed their careers with PaaxonAI Technologies' courses and internships
          </p>
        </motion.div>
      </div>
    </section>
  );
};
