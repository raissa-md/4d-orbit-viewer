import { menu_icon } from './icon_bar.jsx'  
import { export_icon } from './icon_bar.jsx'
import { screenshot_icon } from './icon_bar.jsx'
import { record_icon } from './icon_bar.jsx'
import { options_icon } from './icon_bar.jsx'
import { GSE_coord_icon } from './icon_bar.jsx'
import { bookmark_icon } from './icon_bar.jsx'
import { x_axis_icon } from './camera_align.jsx'
import { y_axis_icon } from './camera_align.jsx'
import { z_axis_icon } from './camera_align.jsx'
import { orthogonal_icon } from './function_bar.jsx'
import { perspective_icon } from './function_bar.jsx'

export const date_picker_image  = `${import.meta.env.BASE_URL}images/help/date_picker.png`
export const sc_criteria_image  = `${import.meta.env.BASE_URL}images/help/sc_criteria.png`
export const sc_selection_image = `${import.meta.env.BASE_URL}images/help/sc_selection.png`

export const chooser_help =
`
# Main Menu Help

The main menu panel lets you select the spacecraft orbits you want to display and the period during which you want to view them.

See the sections below for more information about using the controls.

### Start of Display Interval 

Use the Date and Time selection controls to select the starting day and time of the displayed time interval. The date and time chosen can be no later than the end of the displayed time interval.

### End of Display Interval 

Use the Date and Time selection controls to select the ending day and time of the displayed time interval. The date and time chosen can be no earlier than the beginning of the displayed time interval.

<div style="display:flex; flex-direction:column; align-items:center; font-style:italic">
<img src="${date_picker_image}" width=300>
Example of a date and time selection control
</div>

### Observatories

The Observatories section allows you to select which spacecraft are displayed in the viewer and to customize how they appear. It consists of two controls: a row of filter buttons at the top and a scrollable list of spacecraft below.

The filter buttons determine which spacecraft appear in the list:

<div style="display:flex; flex-direction:column; align-items:center; font-style:italic">
<img src="${sc_criteria_image}" width=300>
Spacecraft filter buttons
</div>

|                |                                                                                                                                                                                                                        |
|----------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **All**        | All spacecraft are listed, regardless of whether orbit data is available for the current time interval. Spacecraft without compatible orbit data will appear in the list but cannot be selected for display.           |
| **Available**  | Only spacecraft with orbit data compatible with the current time interval are listed. Any spacecraft selected from this list will be displayed automatically.                                                          |
| **Selected**   | Only spacecraft that are currently being displayed are listed. This is useful for quickly focusing the camera on a specific spacecraft, or for changing its orbit color or shape.                                      |

The spacecraft list shows all spacecraft matching the current filter. Each row in the list contains four columns:

<div style="display:flex; flex-direction:column; align-items:center; font-style:italic">
<img src="${sc_selection_image}" width=300>
Spacecraft selection
</div>

- **Select** — Check the box to display the spacecraft and its orbit. Only spacecraft with orbit data compatible with the current time interval can be selected. Click **Available** to filter the list to only those spacecraft.
- **Name** — The name of the spacecraft. If the spacecraft is currently being displayed, left-clicking its name will move the camera to follow it as it moves through its orbit. Press **Esc** to return the camera to its default position.
- **Color** — A color swatch showing the current color of the spacecraft's orbit and indicator. Left-click the swatch to open a color picker. Changes are applied immediately.
- **Shape** — The shape used to represent the spacecraft's position in the viewer. Use the dropdown to choose from **Sphere**, **Cone**, **Cylinder**, or **Cube**. Changes are applied immediately.

When you are satisfied with your selections, press **Display Orbits** to apply your changes. To exit without applying changes, click the **Menu** button again.

`
export const transport_help =
`
# Time Selection and Animation Controls

The Time Selection/Animation control allows you to display the orbital positions of the selected observatories at any point within the requested time range. Alternatively, the current display time can advance automatically, animating the observatories along their designated orbits.

### Manual Time Selection

The main component of the control is a slider that represents the time offset from the beginning of the selected time range. Dragging the slider manually allows you to select a specific display time within the chosen time range.

### Automatic Time Advance

You can also enable automatic time advance to animate the observatories along their orbital tracks.

- Click the 'Play' button to start automatic time advance.
- Click the 'Pause' button to pause the time advance at the current position.

### Playback Speed

The animation playback speed can be selected using the animation speed selection button. Left-clicking this button brings up a context menu with the available speed options. Selecting an option immediately adjusts the animation playback speed.

### Looping and Halting

The application can continuously loop through the selected time range or halt when the end time is reached.

- Enabling the Loop Switch causes the display time to advance continuously through the requested time range, returning to the beginning when the end is reached.
- Disabling the Loop Switch causes the display time to halt when the end of the time range is reached.

### Additional Notes

- By default, the Time Selection/Animation control is always visible. However, you can configure an option in the Options dialog box so that the control is hidden except when the mouse hovers near the bottom of the screen.
- The slider's position represents the relative offset of the currently displayed time within the selected time range.
- The slider is labeled with the requested display interval's beginning and end times.
`

export const main_help =
`
# 4D Orbit Viewer Application Help

The 4D Orbit Viewer application allows users to select astronomical space observatories (spacecraft) and time ranges of interest and view their orbits as an interactive 3-D animation.

This dialog window provides a general overview of the application and some tips to guide the user. More detailed help is available by moving the cursor over an interface element to reveal a tooltip for that control or by clicking a question mark icon, which opens detailed instructions for that aspect of the program.

### Basic Use

The 4D Orbit Viewer can plot the orbits of one or more of the more than 200 observatories maintained in the <a href="https://sscweb.gsfc.nasa.gov/sscweb_data_provenance.html">Satellite Situation Center (SSC) database</a>. Trajectories are displayed in a virtual 3-D environment and may be viewed relative to Earth, Mercury, Mars, Venus, the Sun, the Moon, and Sun-Earth Lagrange point 1.

Click the 'menu' button, identified by the 'hamburger' icon <img src="${menu_icon}" style="filter: invert(1) hue-rotate(180deg); width: 16px; height: 16px;">, to open the main menu panel. From here, the desired time range and specific observatories can be selected. In addition to selecting observatories, the user may choose the color used to display each orbit and the shape used to represent each spacecraft’s position.

At the bottom of the display is the Time Selection/Animation control. This can be used to view spacecraft orbital positions at any point in the requested time range. Alternatively, pressing the play button advances the current display time at one of several selectable rates, animating the observatories along their orbits.

The current display time is shown at the bottom of the interface, beneath the Time Selection/Animation control. All spacecraft positions are displayed relative to this time. Initially, the display time is set to the start of the selected time interval. This value changes along with all displayed observatories’ positions when their orbits are animated.

### Spacecraft Position Display

At the bottom right of the display is a list of all currently selected observatories, including the color of each orbital trace and each spacecraft's current orbital position. Positions are displayed in the canonical unit for the currently selected coordinate system. Left-clicking any line in this display focuses the camera on that spacecraft. This is the same behavior implemented in the main menu.

The Spacecraft Position Display can be hidden or revealed by the appropriate control in the Options dialog box.

### Orbit Data Download

To the right of the 'menu' button is the 'download' button <img src="${export_icon}" style="filter: invert(1) hue-rotate(180deg); width: 16px; height: 16px;">. This button opens the Orbit Data Download dialog box. From here, the user can select one, several, or all of the currently displayed observatories and export their orbit data to a text document that can be viewed in a separate 'pop-up' window or saved to the user's local file system.

Because displaying 'pop-up' windows and saving files to the local file system are browser-dependent, the actual behavior of this dialog box may vary depending on the user's local environment.

* Note: If no spacecraft has been selected, attempting to open this dialog box will result in an error.

### Screenshots

To the right of the 'download' button is the 'screenshot' button <img src="${screenshot_icon}" style="filter: invert(1) hue-rotate(180deg); width: 16px; height: 16px;">. Clicking it opens the Screenshot dialog box. This dialog box allows the user to save a screenshot as a PNG image or open it in a new 'pop-up' window. The screenshot shows only observatories, orbits, and planets, not the controls. By default, the image has a white background. However, the user may choose one of 18 other colors.

### Video Capture

To the right of the 'screenshot' button is the video recording button <img src="${record_icon}" style="width: 16px; height: 16px;">. Pressing the video recording button will capture up to 30 seconds of video. Pressing the button again will stop the recording and prompt the user to save the video file. As with screenshots, the video can be saved to the user's hard drive or viewed in a separate 'pop-up' window.

Normally, the video is saved as a WebM file, which is supported by most browsers. However, the application can optionally convert it to MP4. Video conversion is a resource-intensive process and may take some time to complete.

Because displaying 'pop-up' windows and saving files to the local file system are browser-dependent, the application's behavior when saving a screenshot or video may vary depending on the user's local environment.

* Note: If the available screen space is too narrow, only the screenshot button will be visible. Video recording can be accessed by right-clicking the screenshot button, which brings up a dropdown menu allowing the user to select it.

### Options

To the right of the 'video capture' button is the 'options' button <img src="${options_icon}" style="filter: invert(1) hue-rotate(180deg); width: 16px; height: 16px;">. Clicking this button opens the Options dialog box. This dialog box contains controls for setting most application options. These include the display’s background color, whether the Time Selection/Animation control is hidden, the size and position of the grid planes, and the color and style (wireframe or solid surface) of the magnetopause and bow shock fields, along with many other options.

* Note: Currently, options are not saved between sessions.

### Coordinate System Selection

To the right of the 'options' button is the 'coordinate system selection' button <img src="${GSE_coord_icon}" style="filter: invert(1) hue-rotate(180deg); width: 16px; height: 16px;">. Clicking this button opens the Coordinate System Selection dialog box. This dialog box allows the user to choose the coordinate system in which the observatories' positions are displayed. The available coordinate systems include geocentric, heliocentric, areocentric, and selenocentric systems.

### Bookmarks

To the right of the 'coordinate system selection' button is the 'bookmarks' button <img src="${bookmark_icon}" style="filter: invert(1) hue-rotate(180deg); width: 16px; height: 16px;">. Clicking this button opens the Bookmarks dialog box. This dialog box creates a bookmark in the form of a URL that restarts the application with the currently selected observatories and time range. It can optionally copy the URL to the user's clipboard automatically.

### Basic Camera Controls

The camera can be focused on any object in the display. Initially, it is focused on Earth, but this can easily be changed. Clicking any icon in the left-side panel focuses the camera on that object or point. Alternatively, the user can focus the camera on any currently visible spacecraft by using either the spacecraft list in the main menu (accessed with the 'menu' button) or the orbit position display in the bottom-right section of the screen.

Note: If the camera is focused on an spacecraft, it remains focused on that spacecraft throughout its orbit while the display is animated.

The mouse can be used to orbit the camera or zoom in and out from the object of focus. The following table lists the available mouse controls.

|                             |                                                                                                                        |
|-----------------------------|------------------------------------------------------------------------------------------------------------------------|
|**Left Mouse Button**        | Hold down the left mouse button while moving the mouse to rotate (orbit) around the selected object.                   |
|**Scroll Wheel**             | Use the mouse scroll wheel to zoom in or out from the selected object at a slower speed.                              |
|**Middle Mouse Button**      | Hold down the middle mouse button while moving the mouse to zoom in or out from the selected object at a faster speed. |
|**Right Mouse Button**       | Hold down the right mouse button while moving the mouse to pan the camera.                                             |

### Aligning the View to an Axis

At the top center of the user interface, there are three buttons marked "X" <img src="${x_axis_icon}" style="width: 16px; height: 16px;">, "Y" <img src="${y_axis_icon}" style="width: 16px; height: 16px;">, and "Z" <img src="${z_axis_icon}" style="width: 16px; height: 16px;">. Each button aligns the camera with the indicated axis. For example, the "X" button aligns the camera with the X axis. Double-clicking any of these buttons or holding Alt while left-clicking aligns the camera with the given axis from the opposite direction.

### Orthogonal View and Perspective View

The camera will be in the orthogonal view when the application is first started. In this mode, all surfaces are mapped using parallel lines to project their shape onto the view screen. Because the illusion of depth is not present in this mode, orbits and spacecraft positions may be easier to analyze, especially with respect to other observatories and planets.

At any time, the camera may be switched to the perspective view. When using the perspective view, objects that are farther from the camera will appear smaller than objects that are close to the camera. This adds the illusion of depth to the scene.

Switching between the orthogonal <img src="${orthogonal_icon}" style="filter: invert(1) hue-rotate(180deg); width: 16px; height: 16px;"> and perspective <img src="${perspective_icon}" style="filter: invert(1) hue-rotate(180deg); width: 16px; height: 16px;"> views is done using a pair of icons on the right side of the display.

### Other Features

Additional icons along the right side of the display allow the user to access the following features:

|                  |                                                                                                  |
|------------------|--------------------------------------------------------------------------------------------------|
|**Magnetopause**  | Display or hide a representation of Earth's magnetopause. The surface may be rendered as either solid or wireframe, depending on the setting in the options menu. |
|                  |                                                                                                  |
|**Bow Shock**     | Display or hide a representation of the bow shock formed around Earth by the solar wind. The surface may be rendered as either solid or wireframe, depending on the setting in the options menu. |
|                  |                                                                                                  |
|**Grid Planes**   | Display or hide grid lines in the XY, XZ, and YZ planes.                                         |
|                  |                                                                                                  |
|**Terminator**    | Display or hide the day-night terminator line on Earth's surface.                                |
|                  |                                                                                                  |
|**Ambient Light** | Enable or disable ambient lighting in the scene.                                                 |
|                  |                                                                                                  |

Enjoy using the 4D Orbit Viewer web application!


|                                                                                                                                         |
| :-------------------------------------------------------------------------------------------------------------------------------------: |
|*The 4D Orbit Viewer was developed by Raissa Woodland and the Space Physics Data Facility (SPDF) at NASA's Goddard Space Flight Center.* |
|*We welcome your questions, comments, and suggestions!*                                                                                  |
|*Please contact us at NASA-SPDF-Support@nasa.gov*                                                                                        |
`
export const orbit_data_header = (sc, tstart, tend, unit='Re', system='GSE', unit_definition='') =>

`
#Spacecraft Name: ${sc}
#Start Time: ${tstart}
#End Time: ${tend}

#Spacecraft position data in ${unit}, using ${system} coordinates.
# ${unit_definition}

#NOTE: Orbital position data may contain errors.
#Please visit the Satellite Situation Center (SSCWeb) for definitive results.
#https://sscweb.gsfc.nasa.gov/cgi-bin/Locator.cgi

#--------------------------------------------------------------------------
#Time (UTC)                             X                Y                Z
#--------------------------------------------------------------------------
` ;
export const  orbit_data_footer = () =>
`#END OF FILE
` ;