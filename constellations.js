// The 13 constellations along Earth's orbit plane, as seen from Earth with north up.
// from: where the Sun enters each one (official borders, degrees along the orbit plane, year 2000), at: where it is drawn on the ring,
// s: stars as [x, y, brightness in magnitudes], sized to fit a box of 1 by 1, l: lines between the stars
const CON=[
{n:'Aries',from:28.69,at:41,s:[[-0.5,0.11,3.6],[0.197,0.078,2],[0.445,-0.021,2.6],[0.5,-0.11,3.9]],l:[[0,1,2,3]]},
{n:'Taurus',from:53.42,at:71,s:[[-0.5,0.131,3],[-0.05,0.032,0.9],[0.004,0.021,3.4],[0.069,0.024,3.6],[0.039,0.077,3.8],[-0.009,0.119,3.5],[-0.434,0.359,1.6],[0.221,-0.043,3.4],[0.479,-0.069,3.7],[0.226,-0.239,3.9],[0.5,-0.085,3.6],[0.439,-0.359,4.3]],l:[[0,1,2,3,4,5,6],[3,7,8,9],[8,10,11]]},
{n:'Gemini',from:90.15,at:103,s:[[0.486,-0.044,3.3],[0.394,-0.04,2.9],[0.165,0.103,3.1],[-0.103,0.384,4.4],[-0.333,0.5,1.6],[-0.486,0.331,1.2],[-0.397,0.258,4.1],[-0.26,-0.009,3.5],[-0.085,-0.101,4],[0.208,-0.334,1.9],[0.107,-0.5,3.4],[-0.27,-0.279,3.6]],l:[[0,1,2,3,4,5,6,7,8,9,10],[7,11]]},
{n:'Cancer',from:117.99,at:129,s:[[-0.223,-0.249,4.3],[0.015,0,3.9],[0.071,0.151,4.7],[0.124,0.5,4],[0.223,-0.5,3.5]],l:[[0,1,2,3],[1,4]]},
{n:'Leo',from:138.04,at:156,s:[[0.203,-0.229,1.4],[0.266,-0.084,3.5],[0.21,0.047,2],[-0.164,0.229,2.6],[-0.5,0.161,2.1],[-0.239,0.075,3.3],[0.276,0.147,3.4],[0.474,0.163,3.9],[0.5,0.076,3]],l:[[0,1,2,3,4,5,0],[2,6,7,8]]},
{n:'Virgo',from:173.86,at:196,s:[[0.5,-0.065,4],[0.434,-0.151,3.6],[0.265,-0.136,3.9],[0.148,-0.104,2.7],[-0.031,-0.128,4.4],[-0.155,-0.211,1],[-0.368,-0.007,4.1],[-0.5,0.047,3.9],[0.166,0.192,2.9],[0.123,0.024,3.4],[-0.11,0.025,3.4],[-0.222,0.122,4.2],[-0.436,0.211,3.7]],l:[[0,1,2,3,4,5,6,7],[8,9,3],[4,10,11,12]]},
{n:'Libra',from:217.82,at:227,s:[[0.079,-0.372,3.3],[0.382,0.059,2.8],[0.149,0.5,2.6],[-0.161,0.278,3.9],[-0.344,-0.418,3.6],[-0.382,-0.5,3.7]],l:[[0,1,2,3,4,5],[1,3]]},
{n:'Scorpius',from:241.05,at:243.5,s:[[0.485,0.172,2.9],[0.5,0.318,2.3],[0.474,0.443,2.6],[0.282,0.232,2.9],[0.2,0.21,1.1],[0.13,0.145,2.8],[-0.023,-0.09,2.3],[-0.048,-0.244,3],[-0.079,-0.421,3.6],[-0.214,-0.443,3.3],[-0.408,-0.421,1.9],[-0.5,-0.298,3],[-0.463,-0.253,2.4],[-0.395,-0.176,1.6]],l:[[0,1,2],[1,3,4,5,6,7,8,9,10,11,12,13]]},
{n:'Ophiuchus',from:247.64,at:260.5,s:[[-0.309,-0.022,3.3],[-0.243,0.271,3.8],[-0.217,0.314,2.8],[-0.169,0.5,2.1],[0.05,0.406,3.2],[0.213,0.211,3.8],[0.309,0.062,2.7],[0.284,0.043,3.2],[0.165,-0.076,2.5],[-0.033,-0.174,2.4],[0.186,-0.222,4.3],[0.203,-0.268,4.2],[0.214,-0.307,4.5],[0.193,-0.385,4.6],[-0.112,-0.387,3.3],[-0.148,-0.5,4.3]],l:[[0,1,2,3,4,5,6,7,8,9],[4,8,10,11,12,13],[2,9,14,15]]},
{n:'Sagittarius',from:266.24,at:284.5,s:[[0.35,-0.19,3.1],[0.3,-0.107,1.8],[0.317,0.055,2.7],[0.255,0.209,2.8],[0.365,0.367,3.8],[-0.048,-0.5,4],[-0.087,-0.367,4],[-0.002,0.03,2.6],[0.119,0.144,3.2],[-0.277,-0.447,4.1],[-0.378,-0.225,4.4],[-0.433,0.092,4.7],[-0.294,0.169,4.6],[-0.206,0.196,5],[-0.124,0.18,4.9],[0.041,0.162,2],[0.433,0.037,3],[-0.045,0.104,3.3],[-0.052,0.315,3.8],[-0.097,0.335,2.9],[-0.17,0.4,4.9],[-0.209,0.434,3.9],[-0.217,0.5,4.5],[0.002,0.343,3.5],[0.037,0.288,4.9]],l:[[0,1,2,3,4],[5,6,7,8,3],[9,10,11,12,13,14,15,8,2,16,1,7,17,15,18,19,20,21,22],[18,23,24,15]]},
{n:'Capricornus',from:299.66,at:312,s:[[0.5,0.404,4.3],[0.486,0.282,3],[0.429,0.111,4.8],[0.33,-0.306,4.1],[0.29,-0.404,4.1],[-0.162,-0.304,3.8],[-0.5,-0.082,2.9],[-0.411,-0.079,3.7],[-0.204,-0.019,4.3],[-0.01,0.02,4.1]],l:[[0,1,2,3,4,5,6,7,8,9,0]]},
{n:'Aquarius',from:327.49,at:338,s:[[0.5,0.284,3.8],[0.463,0.288,4.7],[0.177,0.299,2.9],[-0.095,0.356,3],[-0.193,0.288,3.9],[-0.252,0.305,3.6],[-0.295,0.286,4],[-0.336,0.047,3.7],[-0.477,-0.062,4.4],[-0.267,-0.348,3.7],[0.024,-0.001,4.3],[-0.102,0.134,4.2],[-0.24,0.351,4.8],[-0.359,-0.356,4],[-0.5,-0.349,4.8]],l:[[0,1,2,3,4,5,6,7,8,9],[2,10],[3,11],[5,12],[13,8,14]]},
{n:'Pisces',from:351.66,at:10,s:[[-0.428,0.24,4.7],[-0.472,0.37,4.5],[-0.484,0.289,4.7],[-0.382,0.164,4.7],[-0.437,-0.011,3.6],[-0.46,-0.185,4.3],[-0.5,-0.37,3.8],[-0.455,-0.342,4.6],[-0.405,-0.261,4.5],[-0.346,-0.221,4.8],[-0.265,-0.15,5.2],[-0.207,-0.118,4.3],[-0.123,-0.091,4.4],[0.161,0.013,4],[0.281,0.033,4.1],[0.338,0.079,4.3],[0.392,0.075,5],[0.434,0.035,3.7],[0.402,-0.035,5],[0.312,-0.06,4.5],[0.269,-0.032,5],[0.5,0.08,4.5]],l:[[0,1,2,0,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,14],[17,21]]}
];
/* Star positions and lines come from d3-celestial (https://github.com/ofrohn/d3-celestial):

Copyright (c) 2015, Olaf Frohn
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
