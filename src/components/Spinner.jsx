import ClipLoader from 'react-spinners/ClipLoader';

const Spinner = ({loading}) => {
    const override = {
        display: 'block',
        margin: '100px auto',
    }
  return (
    <ClipLoader
     color = "#4F46E5"
     size = {150}
     cssOverride = {override}
     loading = {loading}
    />
  )
}

export default Spinner