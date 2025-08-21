import React from 'react';
import {CardRoot, CardBody, Skeleton, SkeletonText} from "@chakra-ui/react";

export const GameCardSkeleton = () => {
    return (
        <CardRoot overflow="hidden" width="300px">
            <Skeleton height="200px" />
            <CardBody>
                <SkeletonText />
            </CardBody>
        </CardRoot>
    );
};