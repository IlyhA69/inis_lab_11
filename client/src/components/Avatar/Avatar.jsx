import PropTypes from 'prop-types';
import Image from 'react-bootstrap/Image';
import placeholder from '../../assets/avatar.svg';

export default function Avatar({ src, size = 32 }) {
  return <Image roundedCircle alt="" src={src || placeholder} width={size} height={size} className="flex-shrink-0" />;
}

Avatar.propTypes = {
  src: PropTypes.string,
  size: PropTypes.number,
};
