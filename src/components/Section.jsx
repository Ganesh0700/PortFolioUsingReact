import React from 'react';
import clsx from 'clsx';

const Section = ({ id, children, className }) => {
  return (
    <section id={id} className={clsx('py-14 sm:py-16 lg:py-20', className)}>
      {children}
    </section>
  );
};

export default Section;
