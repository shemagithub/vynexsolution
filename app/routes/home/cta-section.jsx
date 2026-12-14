import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { Transition } from '~/components/transition';
import { useState } from 'react';
import styles from './cta-section.module.css';

export function CtaSection({ id, sectionRef, visible }) {
  const [focused, setFocused] = useState(false);
  const titleId = `${id}-title`;

  return (
    <Section
      className={styles.cta}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      as="section"
      id={id}
      ref={sectionRef}
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <Transition in={visible || focused}>
        {({ visible: isVisible }) => (
          <div className={styles.content} data-visible={isVisible}>
            <Heading className={styles.title} level={3} as="h2" id={titleId}>
              <DecoderText text="Ready to build something great?" start={isVisible} delay={300} />
            </Heading>
            <Text className={styles.description} size="l" as="p">
              Tell us about your project and we will get back to you within 48 hours.
            </Text>
            <div className={styles.buttons}>
              <Button href="/quote" icon="send" iconHoverShift>
                Get a quote
              </Button>
              <Button secondary href="/contact" icon="arrow-right" iconEnd iconHoverShift>
                Contact us
              </Button>
            </div>
          </div>
        )}
      </Transition>
    </Section>
  );
}
