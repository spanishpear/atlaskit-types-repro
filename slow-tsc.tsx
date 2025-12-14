import React from 'react';
import { token } from '@atlaskit/tokens';
import { cssMap } from '@atlaskit/css';
import { Box } from '@atlaskit/primitives/compiled';

const styles = cssMap({
  lozengeContainer: {
    // @ts-expect-error
    "> span": {
      paddingRight: token('space.0'),
    }
  },
});

export const PermissionLabel = () => {
  return (
      <Box  xcss={styles.lozengeContainer}>
        hi
      </Box>
  );
};
